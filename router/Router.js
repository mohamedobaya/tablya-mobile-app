import { useSelector } from "react-redux";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PATHS } from "../router/paths";
import { NavigationContainer } from "@react-navigation/native";
import StartRouter from "./StartRouter";
import CustomerHomeRouter from "./customer/CustomerHomeRouter";
import DeliveryHomeRouter from "./delivery/DeliveryHomeRouter";

const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const Router = () => {
  const { userData } = useSelector((state) => state.auth);

  // Get user role from userData
  const userRole = userData?.user?.user_metadata?.role;

  // Determine initial route based on role
  let initialRouteName = PATHS.MAIN_ROUTER;
  if (userRole === "customer") {
    initialRouteName = PATHS.CUSTOMER_HOME_ROUTER;
  } else if (userRole === "delivery") {
    initialRouteName = PATHS.DELIVERY_HOME_ROUTER;
  }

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
