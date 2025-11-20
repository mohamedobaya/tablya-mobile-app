import { View } from "react-native";
import { useSelector } from "react-redux";
import { getOrdersStyle } from "../../../../assets/styles/orders/mainOrderStyles";
import { useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import CustomBackBtn from "../../../shared/buttons/CustomBackBtn";
import { ClockCounterClockwiseIcon } from "phosphor-react-native";
import OrderList from "../../../components/orders/OrderList";
import { ScrollView } from "react-native";

const OrderHistoryScreen = () => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getOrdersStyle(theme);
  const { params } = useRoute();
  const { completedOrders } = params;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <CustomBackBtn
          text={"Order History"}
          icon={ClockCounterClockwiseIcon}
        />
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{
            paddingBottom: 120,
          }}
        >
          <OrderList orders={completedOrders} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default OrderHistoryScreen;
