import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";
import StartScreen from "./screens/StartScreen";
import { PATHS } from "../router/paths";
import TestScreen from "./screens/TestScreen";

const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;
const Main = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Navigator
          initialRouteName={PATHS.START}
          screenOptions={{
            headerShown: false,
          }}
        >
          <Screen
            name={PATHS.START}
            component={StartScreen}
            options={{ gestureEnabled: false }}
          />
          <Screen
            name={PATHS.LOGIN}
            component={LoginScreen}
            options={{ gestureEnabled: false }}
          />
          <Screen
            name={PATHS.REGISTER}
            component={RegisterScreen}
            options={{ gestureEnabled: false }}
          />
          <Screen
            name={PATHS.TEST}
            component={TestScreen}
            options={{ gestureEnabled: false }}
          />
        </Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default Main;
