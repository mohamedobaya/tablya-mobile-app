import { useDispatch, useSelector } from "react-redux";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import { useGetCustomerOrdersQuery } from "../../../../lib/redux/APIs/ordersRealtimeAPI";
import Loading from "../../../shared/Loading";
import AppText from "../../../shared/AppText";
import { getOrdersStyle } from "../../../../assets/styles/orders/mainOrderStyles";
import OrderList from "../../../components/orders/OrderList";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback } from "react";
import { setLocation } from "../../../../lib/redux/features/locationSlice";
import { PATHS } from "../../../../router/paths";
import { ForkKnifeIcon, PackageIcon } from "phosphor-react-native";

const OrderScreen = () => {
  const { navigate } = useNavigation();
  const dispatch = useDispatch();
  const { id } = useSelector(
    (state) => state.auth.userData?.session?.user || {}
  );
  const theme = useSelector((state) => state.theme.colors);
  const style = getOrdersStyle(theme);

  useFocusEffect(
    useCallback(() => {
      dispatch(setLocation("Orders"));
    }, [dispatch])
  );

  // Skip query if no user id
  const {
    data: orders,
    isLoading: isOrdersLoading,
    error: ordersError,
  } = useGetCustomerOrdersQuery(id, {
    skip: !id,
  });

  if (!id) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
        <Navbar />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <AppText style={{ color: theme.textMain }}>
            Please log in to view orders
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  if (isOrdersLoading) return <Loading visible={isOrdersLoading} />;

  if (ordersError) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
        <Navbar />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <AppText style={{ color: theme.textMain }}>
            Error loading orders: {ordersError?.message || "Unknown error"}
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  const activeOrders =
    orders?.filter(
      (order) => order.status !== "delivered" && order.status !== "cancelled"
    ) || [];

  const completedOrders =
    orders?.filter(
      (order) => order.status === "delivered" || order.status === "cancelled"
    ) || [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />

      <View style={style.container}>
        <View style={style.headingContainer}>
          <AppText style={style.mainHeading}>Active</AppText>
          <TouchableOpacity
            style={style.subActionBtn}
            onPress={() =>
              navigate(PATHS.ORDER_HISTORY_SCREEN, {
                completedOrders: completedOrders,
              })
            }
          >
            <AppText style={style.subActionTxt}>View History</AppText>
          </TouchableOpacity>
        </View>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingBottom: 120,
          }}
        >
          {activeOrders.length === 0 && (
            <View style={{ alignItems: "center", marginVertical: 100 }}>
              <PackageIcon color={theme.mainFixed} weight="duotone" size={60} />
              <AppText
                style={{
                  width: 200,
                  alignSelf: "center",
                  fontSize: 24,
                  marginVertical: 10,
                  color: theme.textMain,
                  textAlign: "center",
                }}
              >
                You don't have active orders !
              </AppText>
            </View>
          )}
          <OrderList orders={activeOrders} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default OrderScreen;
