import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

export const deliveryAPI = createApi({
  reducerPath: "deliveryAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Delivery", "DeliveryPerson"],
  endpoints: (builder) => ({
    // Get delivery data by user_id
    getDeliveryByUserId: builder.query({
      async queryFn(userId) {
        if (!userId) return { error: { message: "User ID is required" } };

        const { data, error } = await supabase
          .from("deliveries")
          .select("*")
          .eq("user_id", userId)
          .single();

        if (error) return { error };
        return { data };
      },
      providesTags: (result, error, userId) => [
        { type: "Delivery", id: userId },
      ],
      // Real-time updates for delivery availability
      async onCacheEntryAdded(
        userId,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        try {
          await cacheDataLoaded;

          const channel = supabase
            .channel(`delivery-realtime-${userId}`)
            .on(
              "postgres_changes",
              {
                event: "UPDATE",
                schema: "public",
                table: "deliveries",
                filter: `user_id=eq.${userId}`,
              },
              (payload) => {
                const updatedRow = payload?.new;
                if (!updatedRow) return;

                updateCachedData((draft) => {
                  Object.assign(draft, updatedRow);
                });
              }
            )
            .subscribe();

          await cacheEntryRemoved;
          supabase.removeChannel(channel);
        } catch (error) {
          console.error("Delivery realtime subscription error:", error);
        }
      },
    }),

    // Get complete delivery person information by user_id
    getDeliveryPersonById: builder.query({
      async queryFn(userId) {
        if (!userId) return { error: { message: "User ID is required" } };

        const { data, error } = await supabase
          .from("deliveries")
          .select(
            `
            *,
            users (
              id,
              name,
              email,
              phone,
              avatar_url,
              role,
              created_at
            )
          `
          )
          .eq("user_id", userId)
          .single();

        if (error) return { error };
        return { data };
      },
      providesTags: (result, error, userId) => [
        { type: "DeliveryPerson", id: userId },
      ],
      // Real-time updates for delivery person
      async onCacheEntryAdded(
        userId,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        try {
          await cacheDataLoaded;

          // Subscribe to deliveries table changes
          const deliveryChannel = supabase
            .channel(`delivery-person-delivery-${userId}`)
            .on(
              "postgres_changes",
              {
                event: "*",
                schema: "public",
                table: "deliveries",
                filter: `user_id=eq.${userId}`,
              },
              async (payload) => {
                // Refetch complete data when delivery info changes
                const { data } = await supabase
                  .from("deliveries")
                  .select(
                    `
                    *,
                    users (
                      id,
                      name,
                      email,
                      phone,
                      avatar_url,
                      role,
                      created_at
                    )
                  `
                  )
                  .eq("user_id", userId)
                  .single();

                if (data) {
                  updateCachedData(() => data);
                }
              }
            )
            .subscribe();

          // Subscribe to users table changes
          const userChannel = supabase
            .channel(`delivery-person-user-${userId}`)
            .on(
              "postgres_changes",
              {
                event: "UPDATE",
                schema: "public",
                table: "users",
                filter: `id=eq.${userId}`,
              },
              async (payload) => {
                // Refetch complete data when user info changes
                const { data } = await supabase
                  .from("deliveries")
                  .select(
                    `
                    *,
                    users (
                      id,
                      name,
                      email,
                      phone,
                      avatar_url,
                      role,
                      created_at
                    )
                  `
                  )
                  .eq("user_id", userId)
                  .single();

                if (data) {
                  updateCachedData(() => data);
                }
              }
            )
            .subscribe();

          await cacheEntryRemoved;
          supabase.removeChannel(deliveryChannel);
          supabase.removeChannel(userChannel);
        } catch (error) {
          console.error("Delivery person realtime subscription error:", error);
        }
      },
    }),

    // Get all available delivery persons
    getAvailableDeliveryPersons: builder.query({
      async queryFn() {
        const { data, error } = await supabase
          .from("deliveries")
          .select(
            `
            *,
            users (
              id,
              name,
              email,
              phone,
              avatar_url,
              role
            )
          `
          )
          .eq("availability", true)
          .order("created_at", { ascending: false });

        if (error) return { error };
        return { data };
      },
      providesTags: ["DeliveryPerson"],
      // Real-time updates for available delivery persons
      async onCacheEntryAdded(
        arg,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        try {
          await cacheDataLoaded;

          const channel = supabase
            .channel("available-delivery-persons")
            .on(
              "postgres_changes",
              {
                event: "*",
                schema: "public",
                table: "deliveries",
              },
              async (payload) => {
                // Refetch all available delivery persons
                const { data } = await supabase
                  .from("deliveries")
                  .select(
                    `
                    *,
                    users (
                      id,
                      name,
                      email,
                      phone,
                      avatar_url,
                      role
                    )
                  `
                  )
                  .eq("availability", true)
                  .order("created_at", { ascending: false });

                if (data) {
                  updateCachedData(() => data);
                }
              }
            )
            .subscribe();

          await cacheEntryRemoved;
          supabase.removeChannel(channel);
        } catch (error) {
          console.error(
            "Available delivery persons realtime subscription error:",
            error
          );
        }
      },
    }),

    // Update delivery availability
    updateDeliveryAvailability: builder.mutation({
      async queryFn({ userId, isAvailable }) {
        if (!userId) return { error: { message: "User ID is required" } };

        const { data, error } = await supabase
          .from("deliveries")
          .update({ availability: isAvailable })
          .eq("user_id", userId)
          .select()
          .single();

        if (error) return { error };
        return { data };
      },
      invalidatesTags: (result, error, { userId }) => [
        { type: "Delivery", id: userId },
        { type: "DeliveryPerson", id: userId },
        "DeliveryPerson",
      ],
    }),

    // Update delivery location
    updateDeliveryLocation: builder.mutation({
      async queryFn({ userId, currentLocation, city }) {
        if (!userId) return { error: { message: "User ID is required" } };

        const updateData = {};
        if (currentLocation !== undefined)
          updateData.current_location = currentLocation;
        if (city !== undefined) updateData.city = city;

        const { data, error } = await supabase
          .from("deliveries")
          .update(updateData)
          .eq("user_id", userId)
          .select()
          .single();

        if (error) return { error };
        return { data };
      },
      invalidatesTags: (result, error, { userId }) => [
        { type: "Delivery", id: userId },
        { type: "DeliveryPerson", id: userId },
      ],
    }),
  }),
});

export const {
  useGetDeliveryByUserIdQuery,
  useGetDeliveryPersonByIdQuery,
  useGetAvailableDeliveryPersonsQuery,
  useUpdateDeliveryAvailabilityMutation,
  useUpdateDeliveryLocationMutation,
} = deliveryAPI;
