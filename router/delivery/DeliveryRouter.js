import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PATHS } from "../paths";
import TestScreen from "../../src/screens/TestScreen";

const Stack = createNativeStackNavigator();
const { Navigator, Screen } = Stack;

const DeliveryRouter = () => {
  return (
    <Navigator
      initialRouteName={PATHS.TEST_SCREEN}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Screen
        name={PATHS.TEST_SCREEN}
        component={TestScreen}
        options={{ gestureEnabled: false }}
      />
    </Navigator>
  );
};

export default DeliveryRouter;
