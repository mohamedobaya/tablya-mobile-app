import { StyleSheet, View } from "react-native";
import AppText from "../../shared/AppText";
import { useSelector } from "react-redux";

const DeliveryOrderBadge = ({ status }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme, status);
  const displayedStatus = getStatus(status);
  return (
    <View style={style.badge}>
      <AppText style={style.txt}>{displayedStatus}</AppText>
    </View>
  );
};

const getStyle = (theme, status) => {
  const statusColors = getStatusColors(status, theme);

  return StyleSheet.create({
    badge: {
      alignSelf: "flex-start",
      backgroundColor: statusColors.background,
      padding: 4,
      paddingHorizontal: 10,
      borderRadius: 16,
    },
    txt: {
      color: statusColors.color,
      fontSize: 12,
    },
  });
};
const getStatus = (status) => {
  switch (status) {
    case "delivered":
      return "completed";
    case "out_for_delivery":
      return "active";
    case "ready_for_pickup":
      return "new";
    default:
      return "new";
  }
};
const getStatusColors = (status, theme) => {
  switch (status) {
    case "delivered":
      return { background: theme.success20a, color: theme.success };
    case "out_for_delivery":
      return { background: theme.info20a, color: theme.info };
    case "ready_for_pickup":
      return { background: theme.pending20a, color: theme.pending };
    default:
      return { background: theme.pending20a, color: theme.pending };
  }
};

export default DeliveryOrderBadge;
