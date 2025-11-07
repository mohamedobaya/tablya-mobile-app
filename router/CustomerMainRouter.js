import { TouchableOpacity } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { PATHS } from "./paths";
// import HomeScreen from "../src/screens/customer/home/HomeScreen";
// import HomeScreen from "../src/screens/customer/Home/HomeScreen";
import HomeScreen from "../src/screens/customer/home/HomeScreen";
import OrderScreen from "../src/screens/customer/orders/OrderScreen";
import FavoriteScreen from "../src/screens/customer/favourites/FavoriteScreen";
import { HeartIcon, HouseIcon, ScrollIcon } from "phosphor-react-native";
// import colors from "../src/assets/themes/color"; // Import your colors
// import colors from "../assets/themes/color";
import { useSelector } from "react-redux";

const { Navigator, Screen } = createBottomTabNavigator();

const CustomerMainRouter = () => {
  const theme = useSelector((state) => state.theme.colors);

  return (
    <Navigator
      screenOptions={{
        // headerShown: Platform.OS === "ios",

        // Tab Bar Styling
        tabBarStyle: {
          backgroundColor: theme.bgMain, // Background color
          borderTopWidth: 1, // ✅ Top border width
          borderTopColor: theme.textMain10a,
          // height: 80, // Tab bar height
          paddingBottom: 40,
          paddingTop: 20,
        },

        // Active/Inactive Tab Colors
        tabBarActiveTintColor: theme.mainFixed, // Active icon/label color
        tabBarInactiveTintColor: theme.textSub, // Inactive icon/label color

        // Label Styling
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginTop: 4,
        },

        // Icon Styling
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
