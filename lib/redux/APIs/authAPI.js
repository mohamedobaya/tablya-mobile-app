import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

export const authAPI = createApi({
  reducerPath: "authAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getUserData: builder.query({
      async queryFn() {
        const { data, error } = await supabase.auth.getUser();
        if (error) {
          return { error: error.message };
        }
        return { data: data.user.user_metadata };
      },
      providesTags: ["User"],
    }),
  }),
});

export const { useGetUserDataQuery } = authAPI;
