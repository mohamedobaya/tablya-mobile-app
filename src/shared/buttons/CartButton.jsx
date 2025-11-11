import { StyleSheet, TouchableOpacity, View } from "react-native";
import { ShoppingCartSimpleIcon } from "phosphor-react-native";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";
import { useSelector } from "react-redux";
import AppText from "../AppText";

const CartButton = () => {
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const totalQuantity = useSelector((state) => state.cart.items.length);
  return (
    <TouchableOpacity
      style={style.container}
      onPress={() => navigate(PATHS.CART_SCREEN)}
    >
      <ShoppingCartSimpleIcon size={30} weight="fill" color="white" />
      {totalQuantity !== 0 && (
        <View style={style.counterBox}>
          <AppText style={style.counterTxt}>{totalQuantity}</AppText>
        </View>
      )}
    </TouchableOpacity>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    container: {
      position: "relative",
    },
    counterBox: {
      position: "absolute",

      backgroundColor: theme.mainFixed,
      borderRadius: 100,
      fontSize: 12,
      width: 20,
      height: 20,
      alignItems: "center",
      justifyContent: "center",
      bottom: 19,
      left: 19,
    },
    counterTxt: {
      color: theme.white,
    },
  });
};

export default CartButton;
