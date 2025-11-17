import { useSelector } from "react-redux";
import { View } from "react-native";
import { useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import CustomBackBtn from "../../../shared/buttons/CustomBackBtn";
import { PackageIcon } from "phosphor-react-native";
import { ScrollView } from "react-native";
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

const OrderTrackingScreen = () => {
  const theme = useSelector((state) => state.theme.colors);
  const { params } = useRoute();
  const { order } = params;
  const style = getOrdersStyle(theme);

  const { data: cooker, isLoading: isCookerLoading } = useGetCookerByIDQuery(
    order.cooker_id
  );

  if (isCookerLoading) return <Loading visible={isCookerLoading} />;
  // console.log(order.updated_at);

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
              <AppText style={style.cardIdentifiersTxt}>
                {formatTime(order.created_at)}
              </AppText>
              <AppText style={style.cardIdentifiersTxt}>
                {formatDate(order.created_at)}
              </AppText>
            </View>
            <Divider />
            <OrderStatusBar status={order.status} size={33} />
            <View style={{ marginVertical: 20 }}>
              {order.order_items.map((meal) => (
                <OrderMealCard key={meal.id} meal={meal} />
              ))}
            </View>
            <View style={{ marginBottom: 20 }}>
              <BillInfoCard order={order} />
            </View>
            <View style={{ marginBottom: 20 }}>
              <DeliveryInfoCard date={order.updated_at} />
            </View>
            <CookerPrepareCard cooker={cooker} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderTrackingScreen;
