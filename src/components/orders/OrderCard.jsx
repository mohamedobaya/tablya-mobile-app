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
import { useEffect, useState } from "react";
import ReportModal from "../reports/ReportModal";
import { useGetUserProfileQuery } from "../../../lib/redux/APIs/personalInfoSlice";
import {
  useCreateReportMutation,
  useGetUserReportsQuery,
} from "../../../lib/redux/APIs/reportsAPI";
import { showToast } from "../../shared/feedback/toasters";
import { CheckIcon } from "phosphor-react-native";

const OrderCard = ({ order }) => {
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const style = getOrdersStyle(theme);
  const isReportable =
    24 - getHoursDifference(order.created_at, Date.now()) > 0 &&
    (order.status === "delivered" || order.status === "cancelled");

  const { data: user } = useGetUserProfileQuery();
  const [createReport] = useCreateReportMutation();
  const { data: reports } = useGetUserReportsQuery(user?.id, {
    skip: !user?.id, // Skip query if no user ID
  });

  const [isReported, setIsReported] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  useEffect(() => {
    if (reports && Array.isArray(reports)) {
      const hasReport = reports.some((r) => r.target_id === order.id);
      setIsReported(hasReport);
    }
  }, [reports, order.id]);

  const handleReportSubmit = ({ title, category, description }) => {
    // console.log("Report:", { title, category, description });
    try {
      createReport({
        reporterUserId: user.id,
        // orderId: order.id,
        targetId: order.id,
        targetType: "order",
        reason: `${category}_problem`,
        details: description,
      });
    } catch (error) {
      showToast("Error", error.message);
    }
    // Submit to your API
  };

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
          #ORD-{order.id.split("-")[0].toUpperCase()}
        </AppText>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
          <AppText style={style.cardIdentifiersTxt}>
            {formatDate(order.created_at)}
          </AppText>
          {/* <AppText style={style.cardIdentifiersTxt}>|</AppText> */}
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
      {order.order_items.map((meal) => (
        <OrderMealCard key={meal.id} meal={meal} price={meal.price_at_order} />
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
        {isReportable &&
          (!isReported ? (
            <TouchableOpacity
              style={[style.actionBtn, style.reportBtn]}
              onPress={() => setShowReportModal(true)}
            >
              <AppText style={[style.actionTxt, style.reportTxt]}>
                report
              </AppText>
            </TouchableOpacity>
          ) : (
            <View style={[style.actionBtn, style.reportSubmitBtn]}>
              <CheckIcon weight="bold" color={theme.success} size={20} />
              <AppText style={[style.actionTxt, style.reportSubmitTxt]}>
                report submitted
              </AppText>
            </View>
          ))}
        <ReportModal
          visible={showReportModal}
          onClose={() => setShowReportModal(false)}
          onConfirm={handleReportSubmit}
          onCancel={() => setShowReportModal(false)}
          theme={theme}
        />
      </View>
    </View>
  );
};

export default OrderCard;
