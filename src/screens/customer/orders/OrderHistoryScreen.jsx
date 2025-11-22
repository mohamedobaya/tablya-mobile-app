import { View } from "react-native";
import { useSelector } from "react-redux";
import { getOrdersStyle } from "../../../../assets/styles/orders/mainOrderStyles";
import { useRoute } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import CustomBackBtn from "../../../shared/buttons/CustomBackBtn";
import {
  CalendarXIcon,
  ClockCounterClockwiseIcon,
} from "phosphor-react-native";
import OrderList from "../../../components/orders/OrderList";
import { ScrollView } from "react-native";
import AppText from "../../../shared/AppText";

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
          {completedOrders.length === 0 && (
            <View style={{ alignItems: "center", marginVertical: 100 }}>
              <CalendarXIcon
                color={theme.mainFixed}
                weight="duotone"
                size={60}
              />
              <AppText
                style={{
                  width: 200,
                  alignSelf: "center",
                  fontSize: 24,
                  marginVertical: 10,
                  color: theme.textMain,
                  textAlign: "center",
                }}
              >
                You didn't make an order yet !
              </AppText>
            </View>
          )}
          <OrderList orders={completedOrders} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default OrderHistoryScreen;
