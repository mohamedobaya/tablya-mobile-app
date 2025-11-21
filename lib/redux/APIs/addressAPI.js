import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

export const addressAPI = createApi({
  reducerPath: "addressAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Address"],
  endpoints: (builder) => ({
    // Get all addresses for current user with Real-time Subscription
    getAddresses: builder.query({
      async queryFn(_, { dispatch }) {
        try {
          // Get current user
          const {
            data: { user },
            error: userError,
          } = await supabase.auth.getUser();

          if (userError || !user) {
            return {
              error: { message: userError?.message || "User not found" },
            };
          }

          // 1. Initial Fetch to populate the cache
          const { data: initialData, error: initialError } = await supabase
            .from("addresses")
            .select("*")
            .eq("user_id", user.id)
            .order("is_default", { ascending: false })
            .order("created_at", { ascending: false });

          if (initialError) {
            return { error: { message: initialError.message } };
          }

          // 2. Set up the Real-time Subscription
          const channel = supabase.channel(`addresses:${user.id}`);

          // Define the callback function for Realtime updates
          const handleRealtimeUpdate = (payload) => {
            // Because Realtime payloads only contain the changed row,
            // the safest way to maintain sorted data is to refetch all addresses.
            // A more complex solution (not used here for simplicity) would be
            // to manually manipulate the cache based on the payload type (INSERT, UPDATE, DELETE).

            // Dispatch a request to refetch the query data
            dispatch(
              addressAPI.endpoints.getAddresses.initiate(undefined, {
                subscribe: false,
                forceRefetch: true,
              })
            );
          };

          // Subscribe to changes on the 'addresses' table filtered by user_id
          const subscription = channel
            .on(
              "postgres_changes",
              {
                event: "*", // Listen for INSERT, UPDATE, DELETE
                schema: "public",
                table: "addresses",
                filter: `user_id=eq.${user.id}`,
              },
              handleRealtimeUpdate
            )
            .subscribe();

          // 3. Return the initial data and the unsubscribe function
          return {
            data: initialData || [],
            meta: {
              unsubscribed: () => {
                // Return a function that cancels the subscription when the component unmounts
                supabase.removeChannel(channel);
              },
            },
          };
        } catch (error) {
          return {
            error: {
              message:
                error.message || "Failed to establish real-time connection",
            },
          };
        }
      },
      providesTags: ["Address"],
      // Add the meta property to handle cleanup of the subscription
      keepUnusedDataFor: 60,
    }),

    // Add new address - Keep mutations as they are, RTK Query handles invalidating/refetching
    addAddress: builder.mutation({
      async queryFn({
        label,
        city,
        area,
        street,
        buildingNumber,
        floor,
        apartment,
        latitude,
        longitude,
        isPrimary,
      }) {
        try {
          // Get current user
          const {
            data: { user },
            error: userError,
          } = await supabase.auth.getUser();

          if (userError || !user) {
            return {
              error: { message: userError?.message || "User not found" },
            };
          }

          // If this address is default, unset other default addresses
          if (isPrimary) {
            await supabase
              .from("addresses")
              .update({ is_default: false })
              .eq("user_id", user.id);
          }

          // Insert new address
          const { data, error } = await supabase
            .from("addresses")
            .insert({
              user_id: user.id,
              label,
              city,
              area,
              street,
              building_no: buildingNumber,
              floor: floor || null,
              apartment: apartment || null,
              latitude: latitude || null,
              longitude: longitude || null,
              is_default: isPrimary,
            })
            .select()
            .single();

          if (error) {
            return { error: { message: error.message } };
          }

          return {
            data: {
              message: "Address added successfully",
              address: data,
            },
          };
        } catch (error) {
          return {
            error: { message: error.message || "Failed to add address" },
          };
        }
      },
      // Removed optimistic update because Realtime subscription handles UI changes immediately.
      invalidatesTags: ["Address"],
    }),

    // Update address
    updateAddress: builder.mutation({
      async queryFn({
        id,
        label,
        city,
        area,
        street,
        buildingNumber,
        floor,
        apartment,
        latitude,
        longitude,
        isPrimary,
      }) {
        try {
          // Get current user
          const {
            data: { user },
            error: userError,
          } = await supabase.auth.getUser();

          if (userError || !user) {
            return {
              error: { message: userError?.message || "User not found" },
            };
          }

          // If this address is default, unset other default addresses
          if (isPrimary) {
            await supabase
              .from("addresses")
              .update({ is_default: false })
              .eq("user_id", user.id)
              .neq("id", id);
          }

          // Update address
          const { data, error } = await supabase
            .from("addresses")
            .update({
              label,
              city,
              area,
              street,
              building_no: buildingNumber,
              floor: floor || null,
              apartment: apartment || null,
              latitude: latitude || null,
              longitude: longitude || null,
              is_default: isPrimary,
            })
            .eq("id", id)
            .eq("user_id", user.id)
            .select()
            .single();

          if (error) {
            return { error: { message: error.message } };
          }

          return {
            data: {
              message: "Address updated successfully",
              address: data,
            },
          };
        } catch (error) {
          return {
            error: { message: error.message || "Failed to update address" },
          };
        }
      },
      // Removed optimistic update because Realtime subscription handles UI changes immediately.
      invalidatesTags: ["Address"],
    }),

    // Delete address
    deleteAddress: builder.mutation({
      async queryFn(id) {
        try {
          // Get current user
          const {
            data: { user },
            error: userError,
          } = await supabase.auth.getUser();

          if (userError || !user) {
            return {
              error: { message: userError?.message || "User not found" },
            };
          }

          // Delete address
          const { error } = await supabase
            .from("addresses")
            .delete()
            .eq("id", id)
            .eq("user_id", user.id);

          if (error) {
            return { error: { message: error.message } };
          }

          return {
            data: {
              message: "Address deleted successfully",
            },
          };
        } catch (error) {
          return {
            error: { message: error.message || "Failed to delete address" },
          };
        }
      },
      // Removed optimistic update because Realtime subscription handles UI changes immediately.
      invalidatesTags: ["Address"],
    }),

    // Set address as primary
    setPrimaryAddress: builder.mutation({
      async queryFn(id) {
        try {
          // Get current user
          const {
            data: { user },
            error: userError,
          } = await supabase.auth.getUser();

          if (userError || !user) {
            return {
              error: { message: userError?.message || "User not found" },
            };
          }

          // Unset all default addresses
          await supabase
            .from("addresses")
            .update({ is_default: false })
            .eq("user_id", user.id);

          // Set this address as default
          const { data, error } = await supabase
            .from("addresses")
            .update({ is_default: true })
            .eq("id", id)
            .eq("user_id", user.id)
            .select()
            .single();

          if (error) {
            return { error: { message: error.message } };
          }

          return {
            data: {
              message: "Primary address updated successfully",
              address: data,
            },
          };
        } catch (error) {
          return {
            error: {
              message: error.message || "Failed to set primary address",
            },
          };
        }
      },
      // Removed optimistic update because Realtime subscription handles UI changes immediately.
      invalidatesTags: ["Address"],
    }),
  }),
});

export const {
  useGetAddressesQuery,
  useAddAddressMutation,
  useUpdateAddressMutation,
  useDeleteAddressMutation,
  useSetPrimaryAddressMutation,
} = addressAPI;
