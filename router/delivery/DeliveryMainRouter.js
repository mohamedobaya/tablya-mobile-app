import { PATHS } from "../paths";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSelector } from "react-redux";
import Loading from "../../src/shared/Loading";
import { TouchableOpacity, View } from "react-native";
import DeliveryOrderScreen from "../../src/screens/delivery/DeliveryOrderScreen";
import DeliveryStatitcsScreen from "../../src/screens/delivery/DeliveryStatitcsScreen";
import { ScrollIcon, TrendUpIcon } from "phosphor-react-native";
import SupportButton from "../../src/components/delivery/SupportButton";

const { Navigator, Screen } = createBottomTabNavigator();

const DeliveryMainRouter = () => {
  const theme = useSelector((state) => state.theme.colors);
  const userData = useSelector((state) => state.auth.userData);

  if (!userData?.session?.user) return;
  <Loading visible={true} />;

  return (
    <View style={{ flex: 1 }}>
      <Navigator
        screenOptions={{
          tabBarStyle: {
            backgroundColor: theme.bgMain,
            borderTopWidth: 1,
            borderTopColor: theme.textMain10a,
            paddingBottom: 40,
            paddingTop: 20,
          },
          tabBarActiveTintColor: theme.mainFixed,
          tabBarInactiveTintColor: theme.textSub,
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: "600",
            marginTop: 4,
          },
          tabBarIconStyle: {
            marginTop: 5,
          },
          tabBarButton: (props) => (
            <TouchableOpacity
              {...props}
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                shadowColor: theme.textMain,
                shadowOffset: { width: 0, height: -2 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
                elevation: 5,
              }}
            />
          ),
        }}
      >
        <Screen
          name={PATHS.DELIVERY_ORDER_SCREEN}
          component={DeliveryOrderScreen}
          options={{
            tabBarLabel: "Orders",
            headerShown: false,
            tabBarIcon: ({ focused, color }) => (
              <ScrollIcon
                size={24}
                color={color}
                weight={focused ? "duotone" : "regular"}
              />
            ),
          }}
        />
        <Screen
          name={PATHS.DELIVERY_STATISTICS_SCREEN}
          component={DeliveryStatitcsScreen}
          options={{
            tabBarLabel: "Statitcs",
            headerShown: false,
            tabBarIcon: ({ focused, color }) => (
              <TrendUpIcon
                size={24}
                color={color}
                weight={focused ? "duotone" : "regular"}
              />
            ),
          }}
        />
      </Navigator>
      <SupportButton />
    </View>
  );
};

export default DeliveryMainRouter;
