import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

export const favouritesAPI = createApi({
  reducerPath: "favouritesAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["FavoriteCookers", "Cookers"],
  endpoints: (builder) => ({
    getFavoriteCookersByCustomer: builder.query({
      async queryFn(customerId) {
        if (!customerId) return { data: [] };
        const { data, error } = await supabase
          .from("favourite_cookers")
          .select("cooker_id")
          .eq("customer_id", customerId);
        if (error) return { error };
        return { data: (data || []).map((row) => row.cooker_id) };
      },
      providesTags: (result, error, customerId) => [
        { type: "FavoriteCookers", id: customerId || "UNKNOWN" },
      ],
      async onCacheEntryAdded(
        customerId,
        { cacheDataLoaded, updateCachedData, cacheEntryRemoved }
      ) {
        if (!customerId) return;
        await cacheDataLoaded;
        const channel = supabase
          .channel(`fav-cookers-${customerId}`)
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "favourite_cookers",
              filter: `customer_id=eq.${customerId}`,
            },
            (payload) => {
              const { eventType, new: newRow, old: oldRow } = payload;
              updateCachedData((draft) => {
                if (eventType === "INSERT" && newRow?.cooker_id) {
                  if (!draft.includes(newRow.cooker_id))
                    draft.push(newRow.cooker_id);
                } else if (eventType === "DELETE" && oldRow?.cooker_id) {
                  const idx = draft.indexOf(oldRow.cooker_id);
                  if (idx !== -1) draft.splice(idx, 1);
                }
              });
            }
          )
          .subscribe();

        await cacheEntryRemoved;
        supabase.removeChannel(channel);
      },
    }),

    addFavoriteCooker: builder.mutation({
      async queryFn({ customerId, cookerId }) {
        if (!customerId || !cookerId) return { error: "Missing IDs" };
        const { error } = await supabase.from("favourite_cookers").upsert(
          { customer_id: customerId, cooker_id: cookerId },
          {
            onConflict: "customer_id,cooker_id",
            ignoreDuplicates: true,
          }
        );
        if (error) return { error };
        return { data: { cookerId } };
      },
      invalidatesTags: (res, err, { customerId }) => [
        { type: "FavoriteCookers", id: customerId || "UNKNOWN" },
        { type: "Cookers", id: `FAVORITES_${customerId}` },
      ],
    }),

    removeFavoriteCooker: builder.mutation({
      async queryFn({ customerId, cookerId }) {
        if (!customerId || !cookerId) return { error: "Missing IDs" };
        const { error } = await supabase
          .from("favourite_cookers")
          .delete()
          .eq("customer_id", customerId)
          .eq("cooker_id", cookerId);
        if (error) return { error };
        return { data: { cookerId } };
      },
      invalidatesTags: (res, err, { customerId }) => [
        { type: "FavoriteCookers", id: customerId || "UNKNOWN" },
        { type: "Cookers", id: `FAVORITES_${customerId}` },
      ],
    }),

    toggleFavoriteCooker: builder.mutation({
      async queryFn({ customerId, cookerId }) {
        if (!customerId || !cookerId) return { error: "Missing IDs" };

        // Check if already a favorite
        const { data: existing, error: checkError } = await supabase
          .from("favourite_cookers")
          .select("cooker_id")
          .eq("customer_id", customerId)
          .eq("cooker_id", cookerId)
          .single();

        if (checkError && checkError.code !== "PGRST116") {
          // PGRST116 means no rows found, which is fine
          return { error: checkError };
        }

        const isFavorite = !!existing;

        if (isFavorite) {
          // Remove from favorites
          const { error } = await supabase
            .from("favourite_cookers")
            .delete()
            .eq("customer_id", customerId)
            .eq("cooker_id", cookerId);
          if (error) return { error };
          return { data: { cookerId, action: "removed" } };
        } else {
          // Add to favorites
          const { error } = await supabase.from("favourite_cookers").upsert(
            { customer_id: customerId, cooker_id: cookerId },
            {
              onConflict: "customer_id,cooker_id",
              ignoreDuplicates: true,
            }
          );
          if (error) return { error };
          return { data: { cookerId, action: "added" } };
        }
      },
      invalidatesTags: (res, err, { customerId }) => [
        { type: "FavoriteCookers", id: customerId || "UNKNOWN" },
        { type: "Cookers", id: `FAVORITES_${customerId}` },
      ],
    }),

    getFavoriteCookersByCustomerId: builder.query({
      async queryFn(customerId) {
        if (!customerId) return { data: [] };

        // Get favorite cooker IDs and join with cookers table to get full details
        const { data, error } = await supabase
          .from("favourite_cookers")
          .select(
            `
            cooker_id,
            cookers!inner (
              *,
              users (
                name,
                avatar_url,
                email,
                phone
              )
            )
          `
          )
          .eq("customer_id", customerId);

        if (error) return { error };

        // Transform data to return array of cookers with their details
        const cookers = (data || []).map((item) => item.cookers);
        return { data: cookers };
      },
      providesTags: (result, error, customerId) => [
        { type: "Cookers", id: `FAVORITES_${customerId}` },
      ],
      async onCacheEntryAdded(
        customerId,
        { cacheDataLoaded, updateCachedData, cacheEntryRemoved }
      ) {
        if (!customerId) return;
        await cacheDataLoaded;

        // Subscribe to changes in favourite_cookers table
        const favChannel = supabase
          .channel(`fav-cookers-detail-${customerId}`)
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "favourite_cookers",
              filter: `customer_id=eq.${customerId}`,
            },
            async (payload) => {
              // Refetch complete data when favorites change
              const { data } = await supabase
                .from("favourite_cookers")
                .select(
                  `
                  cooker_id,
                  cookers!inner (
                    *,
                    users (
                      name,
                      avatar_url,
                      email,
                      phone
                    )
                  )
                `
                )
                .eq("customer_id", customerId);

              if (data) {
                const cookers = data.map((item) => item.cookers);
                updateCachedData(() => cookers);
              }
            }
          )
          .subscribe();

        // Subscribe to changes in cookers table to catch rating/approval updates
        const cookersChannel = supabase
          .channel(`cookers-updates-${customerId}`)
          .on(
            "postgres_changes",
            {
              event: "UPDATE",
              schema: "public",
              table: "cookers",
            },
            async (payload) => {
              // Check if the updated cooker is in favorites
              const { data } = await supabase
                .from("favourite_cookers")
                .select(
                  `
                  cooker_id,
                  cookers!inner (
                    *,
                    users (
                      name,
                      avatar_url,
                      email,
                      phone
                    )
                  )
                `
                )
                .eq("customer_id", customerId);

              if (data) {
                const cookers = data.map((item) => item.cookers);
                updateCachedData(() => cookers);
              }
            }
          )
          .subscribe();

        await cacheEntryRemoved;
        supabase.removeChannel(favChannel);
        supabase.removeChannel(cookersChannel);
      },
    }),
  }),
});

export const {
  useGetFavoriteCookersByCustomerQuery,
  useAddFavoriteCookerMutation,
  useRemoveFavoriteCookerMutation,
  useToggleFavoriteCookerMutation,
  useGetFavoriteCookersByCustomerIdQuery,
} = favouritesAPI;
