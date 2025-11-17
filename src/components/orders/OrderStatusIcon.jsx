import { View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";

const OrderStatusIcon = ({
  text,
  icon: Icon,
  size,
  isActive = false,
  isCancelled = false,
  isCreated = false,
}) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme, size, isActive);
  return (
    <View style={style.container}>
      <View
        style={[
          style.badge,
          isCancelled && style.badgeCancelled,
          isCreated && style.badgeCreated,
        ]}
      >
        {!isCancelled && !isCreated && (
          <Icon
            size={size}
            color={isActive ? theme.success : theme.textSub}
            weight={isActive ? "fill" : "regular"}
          />
        )}
        {isCancelled && (
          <Icon size={size} color={theme.error} weight={"bold"} />
        )}
        {isCreated && <Icon size={size} color={theme.info} weight={"fill"} />}
      </View>

      <AppText
        style={[
          style.badgeTxt,
          isCancelled && style.badgeTxtCancel,
          isCreated && style.badgeTxtCreated,
        ]}
      >
        {text}
      </AppText>
    </View>
  );
};

const getStyle = (theme, size, isActive) => {
  return StyleSheet.create({
    container: {
      alignItems: "center",
      justifyContent: "flex-start",
      gap: 5,
      width: size * 1.5,
      marginBottom: 20,
    },
    badge: {
      width: size * 1.5,
      height: size * 1.5,
      backgroundColor: isActive ? theme.success20a : theme.textMain10a,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: size,
    },
    badgeCancelled: {
      backgroundColor: theme.error20a,
    },
    badgeCreated: {
      backgroundColor: theme.info20a,
    },
    badgeTxt: {
      color: isActive ? theme.success : theme.textSub,
      fontSize: size * 0.35,
      textAlign: "center",
      position: "absolute", // Position absolutely
      top: size * 1.5 + 5, // Position below the badge
      width: size * 3, // Give it enough width for text
    },
    badgeTxtCancel: {
      color: theme.error,
    },
    badgeTxtCreated: {
      color: theme.info,
    },
  });
};

export default OrderStatusIcon;
