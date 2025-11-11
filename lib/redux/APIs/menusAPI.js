import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

export const menusAPI = createApi({
  reducerPath: "menusAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Menus"],
  endpoints: (builder) => ({
    getMenuByCookerID: builder.query({
      async queryFn(cooker_id) {
        const { data, error } = await supabase
          .from("menu_items")
          .eq("cooker_id", cooker_id);

        if (error) return { error };
        return { data };
      },
      providesTags: (result, error, cooker_id) => [
        { type: "Menus", id: cooker_id },
      ],
    }),
  }),
});

export const { useGetMenuByCookerIDQuery } = menusAPI;
