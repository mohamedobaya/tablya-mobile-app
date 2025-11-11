import { TouchableOpacity, View } from "react-native";
import { getCartListStyle } from "../../../assets/styles/cart/cartListStyle";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import CartItem from "./CartItem";
import { CaretLeftIcon, ShoppingCartSimpleIcon } from "phosphor-react-native";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";

const CartList = () => {
  const { navigate } = useNavigation();
  const cart = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme.colors);
  const style = getCartListStyle(theme);
  //   console.log(cart.items);

  return (
    <View style={style.container}>
      <View style={style.header}>
        <AppText style={style.title}>Cart</AppText>
        <AppText style={style.counter}>{cart.totalQuantity} items</AppText>
      </View>
      <View>
        {cart.items.length !== 0 ? (
          cart.items.map((item) => <CartItem key={item.id} item={item} />)
        ) : (
          <View style={{ alignItems: "center", marginVertical: "20" }}>
            <ShoppingCartSimpleIcon
              color={theme.mainFixed}
              weight="duotone"
              size={60}
            />
            <AppText
              style={{
                alignSelf: "center",
                fontSize: 24,
                marginVertical: 10,
                color: theme.textMain,
              }}
            >
              Cart is empty !
            </AppText>
          </View>
        )}
      </View>
      <TouchableOpacity
        style={style.continueBtn}
        onPress={() => navigate(PATHS.CUSTOMER_MAIN_ROUTER)}
      >
        <CaretLeftIcon size={26} weight="bold" color={theme.mainFixed} />
        <AppText style={style.continueTxt}>Continue Shopping</AppText>
      </TouchableOpacity>
    </View>
  );
};

export default CartList;
