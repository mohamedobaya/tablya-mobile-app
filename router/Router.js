import { useDispatch, useSelector } from "react-redux";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PATHS } from "../router/paths";
import { NavigationContainer } from "@react-navigation/native";
import StartRouter from "./StartRouter";
import CustomerHomeRouter from "./customer/CustomerHomeRouter";
import DeliveryHomeRouter from "./delivery/DeliveryHomeRouter";
import { useGetUserActiveStatusQuery } from "../lib/redux/APIs/personalInfoSlice";
import PendingVerificationScreen from "../src/screens/PendingVerificationScreen";

const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const Router = () => {
  const { isInitialized, userData } = useSelector((state) => state.auth);

  // Get user role from userData
  const userRole = userData?.user?.user_metadata?.role;

  // Get user active status from database

  // Determine initial route based on role and active status
  let initialRouteName = PATHS.MAIN_ROUTER;

  if (userRole === "customer") {
    initialRouteName = PATHS.CUSTOMER_HOME_ROUTER;
  } else if (userRole === "delivery") {
    initialRouteName = PATHS.DELIVERY_HOME_ROUTER;
  }

  // console.log("User is active:", isActive);
  // console.log("User role:", userRole);
  // console.log("Initial route:", initialRouteName);

  // Show loading state while checking user status

  return (
    <NavigationContainer>
      <Navigator
        initialRouteName={initialRouteName}
        screenOptions={{
          headerShown: false,
        }}
      >
        <Screen
          name={PATHS.MAIN_ROUTER}
          component={StartRouter}
          options={{ gestureEnabled: false }}
        />
        <Screen
          name={PATHS.CUSTOMER_HOME_ROUTER}
          component={CustomerHomeRouter}
          options={{ gestureEnabled: false }}
        />
        <Screen
          name={PATHS.DELIVERY_HOME_ROUTER}
          component={DeliveryHomeRouter}
          options={{ gestureEnabled: false }}
        />
      </Navigator>
    </NavigationContainer>
  );
};

export default Router;
