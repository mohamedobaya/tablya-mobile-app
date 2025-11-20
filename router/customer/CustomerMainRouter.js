import { TouchableOpacity, View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { PATHS } from "../paths";
import HomeScreen from "../../src/screens/customer/home/HomeScreen";
import OrderScreen from "../../src/screens/customer/orders/OrderScreen";
import FavoriteScreen from "../../src/screens/customer/favourites/FavoriteScreen";
import { HeartIcon, HouseIcon, ScrollIcon } from "phosphor-react-native";
import { useSelector } from "react-redux";
import AppText from "../../src/shared/AppText";
import Loading from "../../src/shared/Loading";

const { Navigator, Screen } = createBottomTabNavigator();

const CustomerMainRouter = () => {
  const theme = useSelector((state) => state.theme.colors);
  const userData = useSelector((state) => state.auth.userData);

  // Guard: Check if user data is loaded
  if (!userData?.session?.user) return;
  <Loading visible={true} />;

  return (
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
        name={PATHS.CUSTOMER_HOME_SCREEN}
        component={HomeScreen}
        options={{
          tabBarLabel: "Home",
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <HouseIcon
              size={24}
              color={color}
              weight={focused ? "duotone" : "regular"}
            />
          ),
        }}
      />
      <Screen
        name={PATHS.ORDER_SCREEN}
        component={OrderScreen}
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
        name={PATHS.FAVORITE_SCREEN}
        component={FavoriteScreen}
        options={{
          tabBarLabel: "Favourites",
          headerShown: false,
          tabBarIcon: ({ focused, color }) => (
            <HeartIcon
              size={24}
              color={color}
              weight={focused ? "duotone" : "regular"}
            />
          ),
        }}
      />
    </Navigator>
  );
};

export default CustomerMainRouter;
