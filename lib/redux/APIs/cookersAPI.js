import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

export const cookersAPI = createApi({
  reducerPath: "cookersAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Cookers", "MenuItems"],
  endpoints: (builder) => ({
    getTopCookers: builder.query({
      async queryFn() {
        const { data, error } = await supabase
          .from("cookers")
          .select("*, users(name, avatar_url, email, phone)")
          .eq("is_approved", true)
          .order("avg_rating", { ascending: false })
          .limit(3);

        if (error) return { error };
        return { data };
      },
      providesTags: ["Cookers"],
      async onCacheEntryAdded(
        arg,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        const channel = supabase
          .channel("top-cookers-changes")
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "cookers",
              filter: "is_approved=eq.true",
            },
            async (payload) => {
              // Refetch data when changes occur
              const { data } = await supabase
                .from("cookers")
                .select("*, users(name, avatar_url, email, phone)")
                .eq("is_approved", true)
                .order("avg_rating", { ascending: false })
                .limit(3);

              if (data) {
                updateCachedData(() => data);
              }
            }
          )
          .subscribe();

        await cacheEntryRemoved;
        channel.unsubscribe();
      },
    }),
    getAllCookers: builder.query({
      async queryFn() {
        const { data, error } = await supabase
          .from("cookers")
          .select("*, users(name, avatar_url, email, phone)")
          .eq("is_approved", true)
          .order("avg_rating", { ascending: false });

        if (error) return { error };
        return { data };
      },
      providesTags: ["Cookers"],
      async onCacheEntryAdded(
        arg,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        const channel = supabase
          .channel("all-cookers-changes")
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "cookers",
              filter: "is_approved=eq.true",
            },
            async (payload) => {
              const { data } = await supabase
                .from("cookers")
                .select("*, users(name, avatar_url, email, phone)")
                .eq("is_approved", true)
                .order("avg_rating", { ascending: false });

              if (data) {
                updateCachedData(() => data);
              }
            }
          )
          .subscribe();

        await cacheEntryRemoved;
        channel.unsubscribe();
      },
    }),
    getCookerByID: builder.query({
      async queryFn(id) {
        let { data, error } = await supabase
          .from("cookers")
          .select("*, users(name, avatar_url, email, phone)")
          .eq("user_id", id)
          .single();

        if (error) return { error };
        return { data };
      },
      providesTags: (result, error, id) => [{ type: "Cookers", id }],
      async onCacheEntryAdded(
        id,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        const channel = supabase
          .channel(`cooker-${id}-changes`)
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "cookers",
              filter: `user_id=eq.${id}`,
            },
            async (payload) => {
              const { data } = await supabase
                .from("cookers")
                .select("*, users(name, avatar_url, email, phone)")
                .eq("user_id", id)
                .single();

              if (data) {
                updateCachedData(() => data);
              }
            }
          )
          .subscribe();

        await cacheEntryRemoved;
        channel.unsubscribe();
      },
    }),
    getMenuItemsByCookerId: builder.query({
      async queryFn(cookerId) {
        const { data, error } = await supabase
          .from("menu_items")
          .select("*")
          .eq("cooker_id", cookerId)
          .neq("stock", 0);

        if (error) return { error };
        return { data };
      },
      providesTags: (result, error, cookerId) => [
        { type: "MenuItems", id: cookerId },
      ],
      async onCacheEntryAdded(
        cookerId,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        const channel = supabase
          .channel(`menu-items-${cookerId}-changes`)
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "menu_items",
              filter: `cooker_id=eq.${cookerId}`,
            },
            async (payload) => {
              const { data } = await supabase
                .from("menu_items")
                .select("*")
                .eq("cooker_id", cookerId)
                .neq("stock", 0);

              if (data) {
                updateCachedData(() => data);
              }
            }
          )
          .subscribe();

        await cacheEntryRemoved;
        channel.unsubscribe();
      },
    }),
  }),
});

export const {
  useGetTopCookersQuery,
  useGetAllCookersQuery,
  useGetCookerByIDQuery,
  useGetMenuItemsByCookerIdQuery,
} = cookersAPI;
