import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

export const cookersAPI = createApi({
  reducerPath: "cookersAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Cookers"],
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
    }),
    getAllCookers: builder.query({
      async queryFn() {
        // Fixed: was 'queryfn', should be 'queryFn'
        const { data, error } = await supabase
          .from("cookers")
          .select("*, users(name, avatar_url, email, phone)")
          .eq("is_approved", true)
          .order("avg_rating", { ascending: false });

        if (error) return { error };
        return { data };
      },
      providesTags: ["Cookers"],
    }),
    getCookerByID: builder.query({
      async queryFn(id) {
        // Fixed: added 'id' parameter
        let { data, error } = await supabase
          .from("cookers")
          .select("*, users(name, avatar_url, email, phone)")
          .eq("user_id", id)
          .single();

        if (error) return { error };
        return { data };
      },
      providesTags: (result, error, id) => [{ type: "Cookers", id }],
    }),
    getMenuItemsByCookerId: builder.query({
      async queryFn(cookerId) {
        const { data, error } = await supabase
          .from("menu_items")
          .select("*")
          .eq("cooker_id", cookerId)
          .neq("stock", 0);
        // .eq("available", true);

        if (error) return { error };
        return { data };
      },
      providesTags: (result, error, cookerId) => [
        { type: "Cookers", id: cookerId },
      ],
    }),
    // getFavoriteCookersByCustomerId: builder.query({
    //   async queryFn(customerId) {
    //     if (!customerId) return { data: [] };

    //     // Get favorite cooker IDs and join with cookers table to get full details
    //     const { data, error } = await supabase
    //       .from("favourite_cookers")
    //       .select(
    //         `
    //         cooker_id,
    //         cookers!inner (
    //           *,
    //           users (
    //             name,
    //             avatar_url,
    //             email,
    //             phone
    //           )
    //         )
    //       `
    //       )
    //       .eq("customer_id", customerId);

    //     if (error) return { error };

    //     // Transform data to return array of cookers with their details
    //     const cookers = (data || []).map((item) => item.cookers);
    //     return { data: cookers };
    //   },
    //   providesTags: (result, error, customerId) => [
    //     { type: "Cookers", id: `FAVORITES_${customerId}` },
    //   ],
    // }),
  }),
});

export const {
  useGetTopCookersQuery,
  useGetAllCookersQuery,
  useGetCookerByIDQuery,
  useGetMenuItemsByCookerIdQuery,
  // useGetFavoriteCookersByCustomerIdQuery,
} = cookersAPI;
