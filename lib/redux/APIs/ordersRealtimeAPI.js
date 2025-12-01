import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import { supabase } from "../../service/supabase";

// Function to automatically reduce stock when order status changes to confirmed
const autoReduceStock = async (orderId) => {
  try {
    const { data: orderItems, error: itemsError } = await supabase
      .from("order_items")
      .select("menu_item_id, quantity")
      .eq("order_id", orderId);

    if (itemsError) {
      console.error("Error fetching order items:", itemsError);
      return;
    }

    if (orderItems && orderItems.length > 0) {
      await Promise.all(
        orderItems.map(async (item) => {
          const { data: menuItem, error: fetchError } = await supabase
            .from("menu_items")
            .select("stock")
            .eq("id", item.menu_item_id)
            .single();

          if (fetchError) {
            console.error("Error fetching menu item stock:", fetchError);
            return;
          }

          const currentStock = menuItem?.stock ?? 0;
          const newStock = Math.max(currentStock - item.quantity, 0);

          const { error: updateError } = await supabase
            .from("menu_items")
            .update({ stock: newStock })
            .eq("id", item.menu_item_id);

          if (updateError) {
            console.error("Error updating stock:", updateError);
          }
        })
      );
    }
  } catch (err) {
    console.error("Auto stock reduction error:", err);
  }
};

export const ordersRealtimeAPI = createApi({
  reducerPath: "ordersRealtimeAPI",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Orders", "OrderHistory", "OrderDetails", "MealDetails"],
  endpoints: (builder) => ({
    // Get all orders for a customer with their items and menu items
    getCustomerOrders: builder.query({
      async queryFn(userId) {
        try {
          const { data: ordersData, error: ordersError } = await supabase
            .from("orders")
            .select("*")
            .eq("customer_id", userId)
            .order("created_at", { ascending: false });

          if (ordersError) {
            console.error("Orders error:", ordersError);
            return { error: ordersError.message };
          }

          const ordersWithItems = await Promise.all(
            (ordersData || []).map(async (order) => {
              const { data: items, error: itemsError } = await supabase
                .from("order_items")
                .select(
                  `
                  id,
                  title,
                  quantity,
                  price_at_order,
                  menu_item_id,
                  menu_items (
                    id,
                    title,
                    menu_img,
                    price
                  )
                `
                )
                .eq("order_id", order.id);

              if (itemsError) {
                console.warn(
                  "Warning: error fetching items for order",
                  order.id,
                  itemsError
                );
              }

              return {
                ...order,
                order_items: items || [],
              };
            })
          );

          return { data: ordersWithItems };
        } catch (err) {
          console.error("Query error:", err);
          return { error: err.message };
        }
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map((r) => ({ type: "Orders", id: r.id })),
              { type: "Orders", id: "LIST" },
            ]
          : [{ type: "Orders", id: "LIST" }],
      async onCacheEntryAdded(
        userId,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        let channel;
        try {
          await cacheDataLoaded;

          channel = supabase
            .channel(`orders-${userId}`, {
              config: { broadcast: { self: true } },
            })
            .on(
              "postgres_changes",
              {
                event: "*",
                schema: "public",
                table: "orders",
                filter: `customer_id=eq.${userId}`,
              },
              async (payload) => {
                try {
                  // console.log(
                  //   "Order realtime event:",
                  //   payload.eventType,
                  //   payload.new?.id
                  // );

                  if (
                    payload.eventType === "INSERT" ||
                    payload.eventType === "UPDATE"
                  ) {
                    const { data: items } = await supabase
                      .from("order_items")
                      .select(
                        `
                        id,
                        title,
                        quantity,
                        price_at_order,
                        menu_item_id,
                        menu_items (
                          id,
                          title,
                          menu_img,
                          price
                        )
                      `
                      )
                      .eq("order_id", payload.new.id);

                    const orderWithItems = {
                      ...payload.new,
                      order_items: items || [],
                    };

                    updateCachedData((draft) => {
                      if (payload.eventType === "INSERT") {
                        draft.unshift(orderWithItems);
                      } else if (payload.eventType === "UPDATE") {
                        const index = draft.findIndex(
                          (order) => order.id === payload.new.id
                        );
                        if (index !== -1) draft[index] = orderWithItems;
                      }
                    });
                  } else if (payload.eventType === "DELETE") {
                    updateCachedData((draft) => {
                      const index = draft.findIndex(
                        (order) => order.id === payload.old.id
                      );
                      if (index !== -1) draft.splice(index, 1);
                    });
                  }

                  // Auto-reduce stock when order status changes from created to confirmed
                  if (
                    payload.eventType === "UPDATE" &&
                    payload.old?.status === "created" &&
                    payload.new?.status === "confirmed"
                  ) {
                    autoReduceStock(payload.new.id);
                  }
                } catch (e) {
                  console.error("Realtime payload handler error:", e);
                }
              }
            )
            .subscribe((status, err) => {
              // console.log(`Order subscription status: ${status}`, err);
              if (status === "SUBSCRIBED") {
                // console.log(`✓ Subscribed to orders for user ${userId}`);
              } else if (status === "CLOSED") {
                // console.log(`✗ Subscription closed for user ${userId}`);
              } else if (status === "CHANNEL_ERROR") {
                console.error(`Channel error for user ${userId}:`, err);
              }
            });
        } catch (err) {
          console.error("Realtime subscription error:", err);
        }

        await cacheEntryRemoved;
        if (channel) {
          await supabase.removeChannel(channel);
        }
      },
    }),

    // Get detailed order information including customer, cooker, items (without delivery)
    getOrderDetails: builder.query({
      async queryFn(orderId) {
        try {
          const { data: orderData, error: orderError } = await supabase
            .from("orders")
            .select("*")
            .eq("id", orderId)
            .single();

          if (orderError) return { error: orderError.message };

          const { data: customerData } = await supabase
            .from("users")
            .select("id, name, email, phone, avatar_url")
            .eq("id", orderData.customer_id)
            .single();

          const { data: customerAddressData } = await supabase
            .from("customers")
            .select("address")
            .eq("user_id", orderData.customer_id)
            .single();

          const { data: cookerData } = await supabase
            .from("cookers")
            .select("user_id, kitchen_name, avg_rating, total_reviews")
            .eq("user_id", orderData.cooker_id)
            .single();

          let cookerUserData = null;
          if (cookerData?.user_id) {
            const { data: userData } = await supabase
              .from("users")
              .select("name, avatar_url, email, phone")
              .eq("id", cookerData.user_id)
              .single();
            cookerUserData = userData;
          }

          const { data: orderItems, error: itemsError } = await supabase
            .from("order_items")
            .select(
              `
              *,
              menu_items:menu_item_id (
                id,
                title,
                description,
                price,
                menu_img,
                category
              )
            `
            )
            .eq("order_id", orderId);

          if (itemsError) return { error: itemsError.message };

          const fullOrderData = {
            ...orderData,
            customer: customerData
              ? {
                  ...customerData,
                  address: customerAddressData?.address || null,
                }
              : null,
            cooker: cookerData
              ? {
                  ...cookerData,
                  users: cookerUserData,
                }
              : null,
            order_items: orderItems || [],
          };

          return { data: fullOrderData };
        } catch (err) {
          console.error("getOrderDetails error:", err);
          return { error: err.message };
        }
      },
      providesTags: (result, error, arg) =>
        result ? [{ type: "OrderDetails", id: arg }] : [],
      async onCacheEntryAdded(
        orderId,
        { updateCachedData, cacheDataLoaded, cacheEntryRemoved }
      ) {
        let channel;
        try {
          await cacheDataLoaded;

          channel = supabase
            .channel(`order-details-${orderId}`)
            .on(
              "postgres_changes",
              {
                event: "UPDATE",
                schema: "public",
                table: "orders",
                filter: `id=eq.${orderId}`,
              },
              (payload) => {
                updateCachedData((draft) => {
                  if (payload.new) {
                    Object.assign(draft, payload.new);
                  }
                });
              }
            )
            .subscribe((status) => {
              if (status === "SUBSCRIBED") {
                // console.log("✅ Subscribed to order details updates");
              }
            });
        } catch (err) {
          console.error("Realtime subscription error:", err);
        }

        await cacheEntryRemoved;
        if (channel) {
          supabase.removeChannel(channel);
        }
      },
    }),

    // Get meal and chef details
    getMealAndChefDetails: builder.query({
      async queryFn({ mealId, chefId }) {
        try {
          const { data: mealData, error: mealError } = await supabase
            .from("menu_items")
            .select("*")
            .eq("id", mealId)
            .single();

          if (mealError) return { error: mealError.message };

          const { data: chefData, error: chefError } = await supabase
            .from("cookers")
            .select("*, users(name, avatar_url, email, phone)")
            .eq("user_id", chefId)
            .single();

          if (chefError) return { error: chefError.message };

          const fullData = {
            meal: mealData,
            chef: chefData,
          };

          return { data: fullData };
        } catch (err) {
          console.error("getMealAndChefDetails error:", err);
          return { error: err.message };
        }
      },
      providesTags: (result) =>
        result ? [{ type: "MealDetails", id: result.meal?.id }] : [],
    }),

    // Mutation to update meal stock (reduces by quantityToReduce)
    updateMealStock: builder.mutation({
      async queryFn({ mealId, quantityToReduce }) {
        try {
          const { data: currentItem, error: fetchError } = await supabase
            .from("menu_items")
            .select("stock")
            .eq("id", mealId)
            .single();

          if (fetchError) return { error: fetchError.message };

          const currentStock = currentItem?.stock ?? 0;
          const newStock = Math.max(currentStock - quantityToReduce, 0);

          const { data, error: updateError } = await supabase
            .from("menu_items")
            .update({ stock: newStock })
            .eq("id", mealId)
            .select()
            .single();

          if (updateError) return { error: updateError.message };

          return { data };
        } catch (err) {
          console.error("updateMealStock error:", err);
          return { error: err.message };
        }
      },
      invalidatesTags: ["Orders", "OrderDetails"],
    }),

    // Mutation to cancel an order
    cancelOrder: builder.mutation({
      async queryFn({ orderId, reason }) {
        try {
          if (!orderId) {
            return { error: "Order ID is required" };
          }

          const { data, error } = await supabase
            .from("orders")
            .update({ status: "cancelled" })
            .eq("id", orderId)
            .select();

          if (error) return { error: error.message };

          return { data };
        } catch (err) {
          console.error("cancelOrder error:", err);
          return { error: err.message };
        }
      },
      invalidatesTags: (result, error, arg) => [
        { type: "Orders", id: "LIST" },
        { type: "OrderDetails", id: arg.orderId },
      ],
    }),
  }),
});

export const {
  useGetCustomerOrdersQuery,
  useGetOrderDetailsQuery,
  useGetMealAndChefDetailsQuery,
  useUpdateMealStockMutation,
  useCancelOrderMutation,
} = ordersRealtimeAPI;
