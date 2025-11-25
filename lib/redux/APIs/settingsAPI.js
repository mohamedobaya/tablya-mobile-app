import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

export const settingsAPI = createApi({
  reducerPath: "settingsAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["settings"],
  endpoints: (builder) => ({
    getPlatformSettings: builder.query({
      async queryFn() {
        const { data, error } = await supabase
          .from("platform_settings")
          .select("*")
          .eq("id", "b63fcd43-7207-4ddf-a735-24467a0293dc")
          .single();
        if (error) return { error };
        return { data };
      },
      providesTags: ["settings"],
    }),
  }),
});
export const { useGetPlatformSettingsQuery } = settingsAPI;
