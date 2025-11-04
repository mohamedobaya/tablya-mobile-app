import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PATHS } from "./paths";
import HomeScreen from "../src/screens/customer/HomeScreen";
import PersonalInfoScreen from "../src/screens/customer/PersonalInfoScreen";
import PaymentScreen from "../src/screens/customer/PaymentScreen";
import OrderScreen from "../src/screens/customer/OrderScreen";
import OrderTrackingScreen from "../src/screens/customer/OrderTrackingScreen";
import FavoriteScreen from "../src/screens/customer/FavoriteScreen";
import MealScreen from "../src/screens/customer/MealScreen";
import CartScreen from "../src/screens/customer/CartScreen";
const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const CustomerRouter = () => {
  return (
    <Navigator
      initialRouteName={PATHS.CUSTOMER_HOME_SCREEN}
      screenOptions={{
        headerShown: false,
        animation: "none",
      }}
    >
      <Screen
        name={PATHS.CUSTOMER_HOME_SCREEN}
        component={HomeScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.PERSONEL_INFO_SCREEN}
        component={PersonalInfoScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.PAYMENT_METHODS_SCREEN}
        component={PaymentScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.ORDER_SCREEN}
        component={OrderScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.ORDER_TRACKING_SCREEN}
        component={OrderTrackingScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.FAVORITE_SCREEN}
        component={FavoriteScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.MEAL_SCREEN}
        component={MealScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.CART_SCREEN}
        component={CartScreen}
        options={{ gestureEnabled: false }}
      />
    </Navigator>
  );
};

export default CustomerRouter;
