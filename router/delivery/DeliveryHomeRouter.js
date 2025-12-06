import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PATHS } from "../paths";
import PersonalInfoScreen from "../../src/screens/customer/settings/PersonalInfoScreen";
import PaymentScreen from "../../src/screens/customer/orders/PaymentScreen";
import AddressScreen from "../../src/screens/customer/settings/AddressScreen";
import PasswordScreen from "../../src/screens/customer/settings/PasswordScreen";
import DeliveryMainRouter from "./DeliveryMainRouter";
import DeliveryMapScreen from "../../src/screens/delivery/DeliveryMapScreen";
import DeliveryAddressScreen from "../../src/screens/delivery/DeliveryAddressScreen";

const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const DeliveryHomeRouter = () => {
  return (
    <Navigator
      initialRouteName={PATHS.DELIVERY_MAIN_ROUTER}
      screenOptions={{
        headerShown: false,
        animation: "fade",
      }}
    >
      <Screen
        name={PATHS.DELIVERY_MAIN_ROUTER}
        component={DeliveryMainRouter}
        options={{ gestureEnabled: false }}
      />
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
        component={DeliveryAddressScreen}
        // options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.PASSWORD_SCREEN}
        component={PasswordScreen}
        // options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.DELIVERY_MAP_SCREEN}
        component={DeliveryMapScreen}
        // options={{ gestureEnabled: false }}
      />
    </Navigator>
  );
};

export default DeliveryHomeRouter;
