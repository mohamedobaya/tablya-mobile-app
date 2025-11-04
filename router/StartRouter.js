import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PATHS } from "../router/paths";
import StartScreen from "../src/screens/StartScreen";
import LoginScreen from "../src/screens/LoginScreen";
import RegisterScreen from "../src/screens/RegisterScreen";
import TestScreen from "../src/screens/TestScreen";

const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const StartRouter = () => {
  return (
    <Navigator
      initialRouteName={PATHS.START_SCREEN}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Screen
        name={PATHS.START_SCREEN}
        component={StartScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.LOGIN_SCREEN}
        component={LoginScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.REGISTER_SCREEN}
        component={RegisterScreen}
        options={{ gestureEnabled: false }}
      />
      <Screen
        name={PATHS.TEST_SCREEN}
        component={TestScreen}
        options={{ gestureEnabled: false }}
      />
    </Navigator>
  );
};

export default StartRouter;
