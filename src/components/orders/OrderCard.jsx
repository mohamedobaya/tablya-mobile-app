import { TouchableOpacity, View } from "react-native";
import AppText from "../../shared/AppText";
import { useSelector } from "react-redux";
import { getOrdersStyle } from "../../../assets/styles/orders/mainOrderStyles";
import {
  formatDate,
  formatTime,
  getHoursDifference,
} from "../../../lib/helper/timeConvert";
import Divider from "../../shared/Divider";
import OrderTag from "./OrderTag";
import OrderMealCard from "./OrderMealCard";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";

const OrderCard = ({ order }) => {
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const style = getOrdersStyle(theme);
  const isReportable =
    24 - getHoursDifference(order.created_at, Date.now()) > 0 &&
    (order.status === "delivered" || order.status === "cancelled");

  // console.log(
  //   order.created_at,
  //   24 - getHoursDifference(order.created_at, Date.now()),
  //   isReportable
  // );

  return (
    <View style={style.card}>
      <View style={style.cardHeader}>
        <OrderTag status={order.status} />
        <View style={{ flexDirection: "row", gap: 5 }}>
          <AppText style={style.totalTxt}>Total:</AppText>
          <AppText style={style.totalValue}>{order.total} LE</AppText>
        </View>
      </View>
      <View style={style.cardIdentifiers}>
        <AppText style={style.cardIdentifiersTxt}>
          {formatDate(order.created_at)}
        </AppText>
        <AppText style={style.cardIdentifiersTxt}>
          {formatTime(order.created_at)}
        </AppText>
        <AppText style={style.cardIdentifiersTxt}>
          #ORD-{order.id.split("-")[0].toUpperCase()}
        </AppText>
      </View>
      <Divider />
      {order.order_items.map((meal) => (
        <OrderMealCard key={meal.id} meal={meal} />
      ))}
      <View style={style.actionGroup}>
        <TouchableOpacity
          style={style.actionBtn}
          onPress={() =>
            navigate(PATHS.ORDER_TRACKING_SCREEN, { order: order })
          }
        >
          <AppText style={style.actionTxt}>order details</AppText>
        </TouchableOpacity>
        {isReportable && (
          <TouchableOpacity
            style={[style.actionBtn, style.reportBtn]}
            onPress={() =>
              navigate(PATHS.ORDER_TRACKING_SCREEN, { order: order })
            }
          >
            <AppText style={[style.actionTxt, style.reportTxt]}>report</AppText>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default OrderCard;
