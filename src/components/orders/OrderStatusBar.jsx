import { StyleSheet, TouchableOpacity, View } from "react-native";
import OrderStatusIcon from "./OrderStatusIcon";
import {
  CheckIcon,
  FireIcon,
  TruckIcon,
  HouseIcon,
  ScrollIcon,
  XIcon,
  TimerIcon,
} from "phosphor-react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";

const OrderStatusBar = ({ status, size = 30 }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  // Define the status flow
  const statuses = [
    { key: "confirmed", text: "Order Placed", icon: ScrollIcon },
    { key: "preparing", text: "Cooking", icon: FireIcon },
    { key: "out_for_delivery", text: "Out for Delivery", icon: TruckIcon },
    { key: "delivered", text: "Delivered", icon: HouseIcon },
  ];

  // Find current status index
  const currentIndex = statuses.findIndex((s) => s.key === status);

  // Calculate connector width based on size
  const connectorWidth = size * 1.33; // Adjusts proportionally with icon size

  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
      }}
    >
      {status !== "cancelled" &&
        status !== "created" &&
        statuses.map((statusItem, index) => (
          <View key={statusItem.key} style={{ flexDirection: "row" }}>
            <OrderStatusIcon
              text={statusItem.text}
              icon={statusItem.icon}
              size={size}
              isActive={index <= currentIndex}
            />
            {index < statuses.length - 1 && (
              <StatusBar
                isActive={index < currentIndex}
                size={connectorWidth}
                iconSize={size}
              />
            )}
          </View>
        ))}
      {status === "cancelled" && (
        <OrderStatusIcon
          text={"Cancelled"}
          icon={XIcon}
          size={size}
          isCancelled={true}
        />
      )}
      {status === "created" && (
        <View style={style.pendingContainer}>
          <OrderStatusIcon
            text={"Pending"}
            icon={TimerIcon}
            size={size}
            isCreated={true}
          />
          <AppText style={style.pendingMessage}>
            Waiting chef's confirmation !
          </AppText>
        </View>
      )}
    </View>
  );
};

const StatusBar = ({ isActive = false, size = 40, iconSize = 30 }) => {
  const theme = useSelector((state) => state.theme.colors);
  const badgeHeight = iconSize * 1.5; // Match badge height from OrderStatusIcon

  return (
    <View
      style={{
        height: badgeHeight,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          height: 2,
          width: size,
          backgroundColor: isActive ? theme.success : theme.textMain10a,
        }}
      />
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    pendingContainer: {
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      padding: 16,
    },
    pendingMessage: {
      color: theme.textMain,
      textTransform: "capitalize",
      padding: 1,
    },
  });
};

export default OrderStatusBar;
