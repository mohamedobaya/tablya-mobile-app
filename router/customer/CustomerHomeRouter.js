import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PATHS } from "../paths";
import PersonalInfoScreen from "../../src/screens/customer/settings/PersonalInfoScreen";
import PaymentScreen from "../../src/screens/customer/orders/PaymentScreen";
import OrderTrackingScreen from "../../src/screens/customer/orders/OrderTrackingScreen";
import MealScreen from "../../src/screens/customer/home/MealScreen";
import CartScreen from "../../src/screens/customer/cart/CartScreen";
import CustomerMainRouter from "./CustomerMainRouter";
import CookerProfileScreen from "../../src/screens/customer/home/CookerProfileScreen";
import AllCookersScreen from "../../src/screens/customer/home/AllCookersScreen";
import OrderHistoryScreen from "../../src/screens/customer/orders/OrderHistoryScreen";
import AddressScreen from "../../src/screens/customer/settings/AddressScreen";
import PasswordScreen from "../../src/screens/customer/settings/PasswordScreen";
const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const CustomerHomeRouter = () => {
  return (
    <Navigator
      initialRouteName={PATHS.CUSTOMER_MAIN_ROUTER}
      screenOptions={{
        headerShown: false,
        animation: "fade",
      }}
    >
      <Screen
        name={PATHS.CUSTOMER_MAIN_ROUTER}
        component={CustomerMainRouter}
        // options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.COOKER_PROFILE_SCREEN}
        component={CookerProfileScreen}
      />
      <Screen name={PATHS.ALL_COOKER_SCREEN} component={AllCookersScreen} />
      <Screen
        name={PATHS.PERSONEL_INFO_SCREEN}
        component={PersonalInfoScreen}
        // options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.PAYMENT_METHODS_SCREEN}
        component={PaymentScreen}
        // options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.ADDRESS_SCREEN}
        component={AddressScreen}
        // options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.PASSWORD_SCREEN}
        component={PasswordScreen}
        // options={{ gestureEnabled: false }}
      />

      <Screen
        name={PATHS.ORDER_HISTORY_SCREEN}
        component={OrderHistoryScreen}
        // options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.ORDER_TRACKING_SCREEN}
        component={OrderTrackingScreen}
        // options={{ gestureEnabled: false }}
      />

      <Screen
        name={PATHS.MEAL_SCREEN}
        component={MealScreen}
        // options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.CART_SCREEN}
        component={CartScreen}
        // options={{ gestureEnabled: false }}
      />
    </Navigator>
  );
};

export default CustomerHomeRouter;
