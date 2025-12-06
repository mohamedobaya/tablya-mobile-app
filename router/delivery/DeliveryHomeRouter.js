import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PATHS } from "../paths";
import PersonalInfoScreen from "../../src/screens/customer/settings/PersonalInfoScreen";
import PaymentScreen from "../../src/screens/customer/orders/PaymentScreen";
import AddressScreen from "../../src/screens/customer/settings/AddressScreen";
import PasswordScreen from "../../src/screens/customer/settings/PasswordScreen";
import DeliveryMainRouter from "./DeliveryMainRouter";
import DeliveryMapScreen from "../../src/screens/delivery/DeliveryMapScreen";
import DeliveryAddressScreen from "../../src/screens/delivery/DeliveryAddressScreen";
import PendingVerificationScreen from "../../src/screens/PendingVerificationScreen";
import { useGetUserActiveStatusQuery } from "../../lib/redux/APIs/personalInfoSlice";

const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const DeliveryHomeRouter = () => {
  // default route
  let initialRouteName = PATHS.CUSTOMER_MAIN_ROUTER;

  // const { isInitialized, userData } = useSelector((state) => state.auth);
  const { data: activeStatus, isLoading } = useGetUserActiveStatusQuery();

  // Get user active status from database
  const isActive = activeStatus?.is_active;

  // If user is NOT active, show pending verification screen
  if (isActive === false) {
    initialRouteName = PATHS.PENDING_VERIFICATION_SCREEN;
  }
  // If user is active, route based on role
  else {
    initialRouteName = PATHS.DELIVERY_MAIN_ROUTER;
  }

  return (
    <Navigator
      initialRouteName={initialRouteName}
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
      <Screen
        name={PATHS.PENDING_VERIFICATION_SCREEN}
        component={PendingVerificationScreen}
        options={{ gestureEnabled: false }}
      />
    </Navigator>
  );
};

export default DeliveryHomeRouter;
