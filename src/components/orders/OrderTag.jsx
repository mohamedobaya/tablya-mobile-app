import { View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";

const OrderTag = ({ status }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(status, theme);
  return (
    <View style={style.container}>
      <AppText style={style.tag}>{getStatusTxt(status)}</AppText>
    </View>
  );
};

const getStyle = (status, theme) => {
  const statusTheme = getStatusTheme(status, theme);
  return StyleSheet.create({
    container: {
      alignSelf: "flex-start",
    },
    tag: {
      backgroundColor: statusTheme.bg,
      color: statusTheme.color,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
      fontSize: 14,
      fontWeight: "500",
      overflow: "hidden",
    },
  });
};

const getStatusTxt = (status) => {
  switch (status) {
    case "created":
      return "Pending";
    case "confirmed":
      return "Order Placed";
    case "preparing":
      return "Cooking";
    case "out_for_delivery":
    case "ready_for_pickup":
      return "Out for Delivery";
    case "delivered":
      return "Delivered";
    case "cancelled":
      return "Cancelled";
    default:
      return status;
  }
};

const getStatusTheme = (status, theme) => {
  switch (status) {
    case "created":
      return { bg: theme.mainFixed10a, color: theme.mainFixed };
    case "confirmed":
      return { bg: theme.pending20a, color: theme.pending };
    case "preparing":
      return { bg: theme.warning20a, color: theme.warning };
    case "ready_for_pickup":
    case "out_for_delivery":
      return { bg: theme.info20a, color: theme.info };
    case "delivered":
      return { bg: theme.success20a, color: theme.success };
    case "cancelled":
      return { bg: theme.error20a, color: theme.error };
    default:
      return { bg: theme.mainFixed10a, color: theme.mainFixed };
  }
};

export default OrderTag;
