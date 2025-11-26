import { View, StyleSheet } from "react-native";
import { CircleIcon, XIcon } from "phosphor-react-native";
import colors from "../../assets/themes/color";
import AppText from "./AppText";

const AvailableBill = ({
  isAvailable,
  size = 12,
  availableTxt = "Available Now",
  unavailableTxt = "Closed Now",
}) => {
  const style = getStyle(size);
  return (
    <View style={[style.container, isAvailable ? style.success : style.error]}>
      {isAvailable ? (
        <CircleIcon size={size} weight="fill" color={colors.dark.success} />
      ) : (
        <XIcon size={size} weight="bold" color={colors.dark.error} />
      )}
      <AppText
        style={[style.txt, isAvailable ? style.successTxt : style.errorTxt]}
      >
        {isAvailable ? availableTxt : unavailableTxt}
      </AppText>
    </View>
  );
};

const getStyle = (size) => {
  return StyleSheet.create({
    container: {
      alignSelf: "flex-start",
      borderRadius: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingVertical: 6,
      paddingHorizontal: 8,
    },
    txt: {
      fontSize: size,
      fontWeight: 400,
    },
    success: {
      backgroundColor: colors.dark.success20a,
    },
    successTxt: {
      color: colors.dark.success,
    },
    error: {
      backgroundColor: colors.dark.error20a,
    },
    errorTxt: {
      color: colors.dark.error,
    },
  });
};

export default AvailableBill;
