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
  CreditCardIcon,
  MapPinIcon,
  MoneyWavyIcon,
  PhoneIcon,
  UserIcon,
} from "phosphor-react-native";
import { truncateText } from "../../../lib/helper/truncateText";

const DeliveryOrderCard = ({ order }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  //   console.log(order.order_items);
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
      marginTop: 10,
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
