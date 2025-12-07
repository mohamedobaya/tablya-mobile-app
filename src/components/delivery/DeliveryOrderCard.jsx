import {
  View,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import { formatDate, formatTime } from "../../../lib/helper/timeConvert";
import Divider from "../../shared/Divider";
import DeliveryOrderBadge from "./DeliveryOrderBadge";
import {
  CheckIcon,
  CreditCardIcon,
  MapPinIcon,
  MoneyWavyIcon,
  PhoneIcon,
  ScrollIcon,
  UserIcon,
  XIcon,
} from "phosphor-react-native";
import { truncateText } from "../../../lib/helper/truncateText";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";
import { useUpdateOrderStatusMutation } from "../../../lib/redux/APIs/deliveryOrderAPI";
import Loading from "../../shared/Loading";
import { showToast } from "../../shared/feedback/toasters";
const DeliveryOrderCard = ({ order, activeDeliveries }) => {
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  // ----- api functions ----- //
  const [updateOrderStatus, { isLoading: isChangingOrderStatus }] =
    useUpdateOrderStatusMutation();

  // ----- handlers ----- //
  const handlePhoneCall = async (phoneNumber) => {
    if (!phoneNumber) {
      Alert.alert("Error", "Phone number not available");
      return;
    }

    // Remove any spaces or special characters from phone number
    const cleanedNumber = phoneNumber.replace(/[^0-9+]/g, "");
    const phoneUrl = `tel:${cleanedNumber}`;

    try {
      const supported = await Linking.canOpenURL(phoneUrl);

      if (supported) {
        await Linking.openURL(phoneUrl);
      } else {
        Alert.alert(
          "Unable to call",
          "Your device doesn't support phone calls"
        );
      }
    } catch (error) {
      console.error("Error making phone call:", error);
      Alert.alert("Error", "Failed to make phone call");
    }
  };

  const handleReceiveOrder = (newStatus) => {
    if (activeDeliveries > 1 && newStatus === "out_for_delivery") {
      showToast("Maximum active orders reached !");
      return;
    }

    updateOrderStatus({ orderId: order.id, status: newStatus });
    if (newStatus === "out_for_delivery") showToast("New Active Order");
    if (newStatus === "delivered") showToast("Order Delivered");
  };

  if (isChangingOrderStatus)
    return <Loading visible={isChangingOrderStatus} isSolid={false} />;

  // console.log(activeDeliveries);

  return (
    <View style={style.card}>
      <DeliveryOrderCardHeader style={style} order={order} theme={theme} />
      <Divider />
      <DeliveryOrderCardDetails style={style} order={order} />
      <DeliveryOrderCardInformation
        style={style}
        order={order}
        theme={theme}
        handlePhoneCall={handlePhoneCall}
      />
      {order.status !== "delivered" && (
        <View style={style.cardActionsContainer}>
          {/* Mark Complete */}
          {order.status === "out_for_delivery" && (
            <TouchableOpacity
              style={[style.cardActionBtn, style.cardActionBtnMain]}
              activeOpacity={0.7}
              onPress={() => handleReceiveOrder("delivered")}
            >
              <CheckIcon weight="bold" size={12} color={theme.white} />
              <AppText style={[style.cardActionTxt, style.cardActionTxtMain]}>
                Mark Complete
              </AppText>
            </TouchableOpacity>
          )}
          {/* Receive Order */}
          {order.status === "ready_for_pickup" && (
            <TouchableOpacity
              style={[style.cardActionBtn, style.cardActionBtnMain]}
              activeOpacity={0.7}
              onPress={() => handleReceiveOrder("out_for_delivery")}
            >
              <ScrollIcon weight="fill" size={12} color={theme.white} />
              <AppText style={[style.cardActionTxt, style.cardActionTxtMain]}>
                Receive Order
              </AppText>
            </TouchableOpacity>
          )}
          {/* Open in Map */}
          <TouchableOpacity
            style={[style.cardActionBtn, style.cardActionBtnMap]}
            activeOpacity={0.7}
            onPress={() =>
              navigate(PATHS.DELIVERY_MAP_SCREEN, { order: order })
            }
          >
            <MapPinIcon weight="fill" size={12} color={theme.white} />
            <AppText style={[style.cardActionTxt, style.cardActionTxtMap]}>
              Open in Map
            </AppText>
          </TouchableOpacity>
        </View>
      )}
      {/* {order.status !== "delivered" && (
        <TouchableOpacity style={style.cardActionBtn} activeOpacity={0.7}>
          <XIcon weight="bold" size={12} color={theme.mainFixed} />
          <AppText style={style.cardActionTxt}>Cancel order</AppText>
        </TouchableOpacity>
      )} */}
    </View>
  );
};
const getStyle = (theme) => {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.bgThird,
      marginVertical: 10,
      padding: 16,
      borderRadius: 16,
    },
    headingContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    headingItem: {
      fontWeight: 400,
      fontSize: 14,
      color: theme.textSub,
    },
    timeDetails: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    orderContainer: {
      backgroundColor: theme.bgFourth,
      padding: 16,
      borderRadius: 16,
    },
    orderTitle: {
      fontWeight: 600,
      fontSize: 18,
      color: theme.textMain,
      marginBottom: 10,
    },
    orderItem: {
      color: theme.textSub,
      fontWeight: 400,
      fontSize: 16,
      marginVertical: 5,
      marginLeft: 10,
    },
    deliveryInfoContainer: {
      backgroundColor: theme.info10a,
      padding: 16,
      borderRadius: 16,
      marginVertical: 10,
    },
    deliveryDetails: {
      marginBottom: 10,
      marginLeft: 10,
    },
    deliveryItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      marginVertical: 4,
    },
    deliveryTxt: {
      fontWeight: 300,
      fontSize: 16,
      color: theme.textMain,
      textTransform: "capitalize",
      padding: 1,
    },
    cardActionsContainer: {
      marginTop: 20,
      marginVertical: 10,
      flexDirection: "row",
      gap: 10,
    },
    cardActionBtn: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
      borderColor: theme.mainFixed,
      borderRadius: 8,
      padding: 8,
      gap: 5,
    },
    cardActionTxt: {
      fontSize: 12,
      color: theme.mainFixed,
      textTransform: "capitalize",
      padding: 1,
    },
    cardActionBtnMain: {
      backgroundColor: theme.mainFixed,
    },
    cardActionTxtMain: {
      color: theme.white,
    },
    cardActionBtnMap: {
      backgroundColor: theme.info,
      borderColor: theme.info,
    },
    cardActionTxtMap: {
      color: theme.white,
    },
  });
};

const DeliveryOrderCardHeader = ({ style, order, theme }) => {
  return (
    <View style={style.headingContainer}>
      <View style={{ gap: 5 }}>
        <AppText style={[style.headingItem, { fontWeight: 700 }]}>
          #ORD-{order.id.split("-")[0].toUpperCase()}
        </AppText>
        <View style={style.timeDetails}>
          <AppText style={style.headingItem}>
            {formatDate(order.created_at)}
          </AppText>
          <AppText
            style={[
              style.headingItem,
              { color: theme.mainFixed, fontWeight: 700 },
            ]}
          >
            {formatTime(order.created_at)}
          </AppText>
        </View>
      </View>
      <DeliveryOrderBadge status={order.status} />
    </View>
  );
};

const DeliveryOrderCardDetails = ({ style, order }) => {
  return (
    <View style={style.orderContainer}>
      <AppText style={style.orderTitle}>Order Details</AppText>
      {order.order_items.map((item) => (
        <AppText
          key={item.title}
          style={style.orderItem}
        >{`${item.quantity}x ${item.title}`}</AppText>
      ))}
    </View>
  );
};

const DeliveryOrderCardInformation = ({
  style,
  order,
  theme,
  handlePhoneCall,
}) => {
  return (
    <View style={style.deliveryInfoContainer}>
      <AppText style={style.orderTitle}>Delivery Information</AppText>
      <View style={style.deliveryDetails}>
        <View style={style.deliveryItem}>
          <UserIcon color={theme.info} weight="fill" size={16} />
          <AppText style={style.deliveryTxt}>{order.customer.name}</AppText>
        </View>
        <View style={style.deliveryItem}>
          <MapPinIcon color={theme.info} weight="fill" size={16} />
          <AppText style={style.deliveryTxt}>
            {truncateText(order.address, 30)}
          </AppText>
        </View>
        <TouchableOpacity
          style={style.deliveryItem}
          activeOpacity={0.7}
          onPress={() => handlePhoneCall(order.customer.phone)}
        >
          <PhoneIcon color={theme.info} weight="fill" size={16} />
          <AppText
            style={[
              style.deliveryTxt,
              {
                textDecorationLine: "underline",
                color: theme.info,
                fontWeight: 400,
              },
            ]}
          >
            {order.customer.phone}
          </AppText>
        </TouchableOpacity>
      </View>
      <AppText style={style.orderTitle}>Payment Method</AppText>
      <View style={style.deliveryDetails}>
        <View style={style.deliveryItem}>
          {order.payment_method === "cash" ? (
            <MoneyWavyIcon color={theme.info} weight="fill" size={16} />
          ) : (
            <CreditCardIcon color={theme.info} weight="fill" size={16} />
          )}
          <AppText style={style.deliveryTxt}>
            {order.payment_method === "cash" ? "cash" : "credit card"}
          </AppText>
        </View>
      </View>
    </View>
  );
};

export default DeliveryOrderCard;
