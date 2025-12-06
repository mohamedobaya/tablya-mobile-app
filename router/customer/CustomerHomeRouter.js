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
import PendingVerificationScreen from "../../src/screens/PendingVerificationScreen";
import { useGetUserActiveStatusQuery } from "../../lib/redux/APIs/personalInfoSlice";
const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const CustomerHomeRouter = () => {
  // default route
  // const { isInitialized, userData } = useSelector((state) => state.auth);
  const { data: activeStatus, isLoading } = useGetUserActiveStatusQuery(
    undefined,
    {
      refetchOnMountOrArgChange: true,
    }
  );

  // Get user active status from database
  // Default to true while loading to avoid flashing pending screen unnecessarily
  // or handle loading state separately if desired
  const isActive = activeStatus?.is_active ?? true;

  return (
    <Navigator
      screenOptions={{
        headerShown: false,
        animation: "fade",
      }}
    >
      {isActive === false ? (
        <Screen
          name={PATHS.PENDING_VERIFICATION_SCREEN}
          component={PendingVerificationScreen}
        />
      ) : (
        <>
          <Screen
            name={PATHS.CUSTOMER_MAIN_ROUTER}
            component={CustomerMainRouter}
          />
          <Screen
            name={PATHS.COOKER_PROFILE_SCREEN}
            component={CookerProfileScreen}
          />
          <Screen name={PATHS.ALL_COOKER_SCREEN} component={AllCookersScreen} />
          <Screen
            name={PATHS.PERSONEL_INFO_SCREEN}
            component={PersonalInfoScreen}
          />
          <Screen
            name={PATHS.PAYMENT_METHODS_SCREEN}
            component={PaymentScreen}
          />
          <Screen name={PATHS.ADDRESS_SCREEN} component={AddressScreen} />
          <Screen name={PATHS.PASSWORD_SCREEN} component={PasswordScreen} />

          <Screen
            name={PATHS.ORDER_HISTORY_SCREEN}
            component={OrderHistoryScreen}
          />
          <Screen
            name={PATHS.ORDER_TRACKING_SCREEN}
            component={OrderTrackingScreen}
          />

          <Screen name={PATHS.MEAL_SCREEN} component={MealScreen} />
          <Screen name={PATHS.CART_SCREEN} component={CartScreen} />
        </>
      )}
    </Navigator>
  );
};

export default CustomerHomeRouter;
