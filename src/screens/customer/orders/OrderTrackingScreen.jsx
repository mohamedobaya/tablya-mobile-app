import { useSelector } from "react-redux";
import { TouchableOpacity, View, ScrollView } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useRef, useState } from "react";
import Navbar from "../../../layouts/Navbar";
import CustomBackBtn from "../../../shared/buttons/CustomBackBtn";
import { PackageIcon } from "phosphor-react-native";
import { getOrdersStyle } from "../../../../assets/styles/orders/mainOrderStyles";
import AppText from "../../../shared/AppText";
import { formatDate, formatTime } from "../../../../lib/helper/timeConvert";
import Divider from "../../../shared/Divider";
import OrderStatusBar from "../../../components/orders/OrderStatusBar";
import OrderMealCard from "../../../components/orders/OrderMealCard";
import { useGetCookerByIDQuery } from "../../../../lib/redux/APIs/cookersAPI";
import Loading from "../../../shared/Loading";
import CookerPrepareCard from "../../../components/customer/CookerPrepareCard";
import DeliveryInfoCard from "../../../components/orders/DeliveryInfoCard";
import BillInfoCard from "../../../components/orders/BillInfoCard";
import CustomModal from "../../../shared/feedback/CustomModal";
import {
  useCancelOrderMutation,
  useGetOrderDetailsQuery,
} from "../../../../lib/redux/APIs/ordersRealtimeAPI";
import { showToast } from "../../../shared/feedback/toasters";
import { PATHS } from "../../../../router/paths";
import DeliveryPersonCard from "../../../components/customer/DeliveryPersonCard";

const OrderTrackingScreen = () => {
  const { navigate, goBack } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const { params } = useRoute();
  const { order } = params;
  const style = getOrdersStyle(theme);

  // Track if component is mounted
  const isMountedRef = useRef(true);

  // State declarations
  const [isModalVisible, setModalVisible] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  // RTK Query hooks
  const { data: orderDetails, isLoading: isFetchingOrderDetails } =
    useGetOrderDetailsQuery(order.id, {
      skip: isNavigating,
    });

  const { data: cooker, isLoading: isCookerLoading } = useGetCookerByIDQuery(
    order.cooker_id,
    {
      skip: isNavigating,
    }
  );

  const [cancelOrder, { isLoading: isCancelling }] = useCancelOrderMutation();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Use orderDetails status if available, otherwise fall back to order status from params
  const currentStatus = orderDetails?.status || order.status;

  // Handler to open modal
  const handleCancelPress = () => {
    setModalVisible(true);
  };

  // Handler for confirmation
  const handleConfirmCancel = () => {
    // Close modal first
    setModalVisible(false);

    // Set navigating state to disable queries
    setIsNavigating(true);

    // Start the cancellation process
    cancelOrder({ orderId: order.id })
      .unwrap()
      .then(() => {
        // Navigate immediately, don't wait
        goBack();

        // Show toast after navigation
        requestAnimationFrame(() => {
          showToast("Success", "Order cancelled successfully!");
        });
      })
      .catch((error) => {
        console.error("Failed to cancel order:", error);
        if (isMountedRef.current) {
          setIsNavigating(false); // Re-enable queries on error
        }
        showToast("Error", error?.message || "Failed to cancel order");
      });
  };

  if (isCookerLoading) {
    return <Loading visible={true} />;
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <CustomBackBtn text={"Order Details"} icon={PackageIcon} />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      >
        <View style={style.container}>
          <View style={style.card}>
            <View style={style.cardIdentifiers}>
              <AppText style={style.cardIdentifiersTxt}>
                #ORD-{order.id.split("-")[0].toUpperCase()}
              </AppText>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <AppText style={style.cardIdentifiersTxt}>
                  {formatDate(order.created_at)}
                </AppText>
                <AppText
                  style={[
                    style.cardIdentifiersTxt,
                    { fontWeight: 700, color: theme.mainFixed },
                  ]}
                >
                  {formatTime(order.created_at)}
                </AppText>
              </View>
            </View>
            <Divider />
            <OrderStatusBar status={currentStatus} size={33} />
            <View style={{ marginVertical: 20 }}>
              {order.order_items.map((meal) => (
                <OrderMealCard
                  key={meal.id}
                  meal={meal}
                  price={meal.price_at_order}
                />
              ))}
            </View>
            <View style={{ marginBottom: 20 }}>
              <BillInfoCard order={order} />
            </View>
            <View style={{ marginBottom: 20 }}>
              <DeliveryInfoCard
                date={order.updated_at}
                address={order.address}
              />
            </View>
            {order.delivery_id && (
              <DeliveryPersonCard deliveryID={order.delivery_id} />
            )}
            {cooker && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  navigate(PATHS.COOKER_PROFILE_SCREEN, { cooker })
                }
              >
                <CookerPrepareCard cooker={cooker} />
              </TouchableOpacity>
            )}

            {currentStatus === "created" && (
              <TouchableOpacity
                style={style.cancelBtn}
                onPress={handleCancelPress}
                disabled={isCancelling}
              >
                <AppText style={style.cancelTxt}>
                  {isCancelling ? "Cancelling..." : "Cancel Order"}
                </AppText>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>

      {/* Modal Implementation */}
      <CustomModal
        visible={isModalVisible}
        onClose={() => setModalVisible(false)}
        onConfirm={handleConfirmCancel}
        title="Cancel Order"
        message="Are you sure you want to cancel this order? This action cannot be undone."
        confirmText="Yes, Cancel"
        cancelText="No, Keep Order"
        theme={theme}
      />

      {/* Show loading overlay during cancellation */}
      {isCancelling && <Loading visible={true} />}
    </SafeAreaView>
  );
};

export default OrderTrackingScreen;
