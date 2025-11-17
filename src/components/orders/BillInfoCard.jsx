import { StyleSheet, View } from "react-native";
import { useGetUserDataQuery } from "../../../lib/redux/APIs/authAPI";
import Loading from "../../shared/Loading";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import { ClockIcon, MapPinIcon, PhoneIcon } from "phosphor-react-native";
import { truncateText } from "../../../lib/helper/truncateText";
import { convertTime } from "../../../lib/helper/timeConvert";

const DeliveryInfoCard = ({ order }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  console.log(order);

  return (
    <View style={style.billCard}>
      <AppText style={style.billTitle}>Bill Details</AppText>
      <View style={style.billInfo}>
        <View style={style.billItem}>
          <AppText style={style.billItemLabel}>Subtotal</AppText>
          <AppText style={style.billItemTxt}>{order.subtotal} LE</AppText>
        </View>
        <View style={style.billItem}>
          <AppText style={style.billItemLabel}>Delivery Fees</AppText>
          <AppText style={style.billItemTxt}>{order.delivery_fee} LE</AppText>
        </View>
        <View style={style.billItem}>
          <AppText style={[style.billItemLabel, style.billItemTotal]}>
            Total
          </AppText>
          <AppText style={[style.billItemTxt, style.billItemTotal]}>
            {order.total} LE
          </AppText>
        </View>
      </View>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    billCard: {
      backgroundColor: theme.error10a,
      borderRadius: 16,
      padding: 20,
    },
    billTitle: {
      fontWeight: 500,
      fontSize: 20,
      color: theme.textMain,
      marginBottom: 20,
    },
    billInfo: {
      gap: 15,
    },
    billItem: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 8,
    },
    billItemLabel: {
      color: theme.textSub,
      fontWeight: 400,
      fontSize: 18,
    },
    billItemTxt: {
      fontWeight: 400,
      fontSize: 18,
      color: theme.textMain,
      lineHeight: 25,
    },
    billItemTotal: {
      fontWeight: 600,
      fontSize: 20,
      color: theme.mainFixed,
    },
  });
};

export default DeliveryInfoCard;
