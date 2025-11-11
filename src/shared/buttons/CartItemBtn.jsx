import { View, TouchableOpacity } from "react-native";
import {
  MinusIcon,
  PlusIcon,
  ShoppingCartSimpleIcon,
} from "phosphor-react-native";
import { useDispatch, useSelector } from "react-redux";
import { getMenuStyle } from "../../../assets/styles/customer/menuStyle";
import {
  addToCart,
  decreaseQuantity,
  increaseQuantity,
  selectItemQuantity,
} from "../../../lib/redux/features/cartSlice";
import AppText from "../AppText";

const CartItemBtn = ({ item }) => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.colors);
  const cart = useSelector((state) => state.cart);
  const style = getMenuStyle(theme);
  const itemQuantity = useSelector((state) =>
    selectItemQuantity(state, item.id)
  );

  // cart logic
  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };

  const handleIncreaseQuantity = (id, stock) => {
    if (itemQuantity < stock) dispatch(increaseQuantity(id));
  };

  const handleDecreaseQuantity = (id) => {
    if (itemQuantity > 0) dispatch(decreaseQuantity(id));
  };

  return (
    <View>
      {itemQuantity === 0 ? (
        <TouchableOpacity
          style={style.itemCartBtn}
          onPress={() => handleAddToCart(item)}
        >
          <ShoppingCartSimpleIcon weight="fill" color={theme.white} />
        </TouchableOpacity>
      ) : (
        <View style={style.cartGroup}>
          <TouchableOpacity
            style={[
              style.quantityMinus,
              itemQuantity === 0 && { opacity: 0.5 },
            ]}
            onPress={() => handleDecreaseQuantity(item.id)}
          >
            <MinusIcon color={theme.textSub} weight="bold" size={20} />
          </TouchableOpacity>
          <AppText style={style.quantityTxt}>{itemQuantity}</AppText>
          <TouchableOpacity
            style={[
              style.quantityPlus,
              itemQuantity === item.stock && { opacity: 0.5 },
            ]}
            onPress={() => handleIncreaseQuantity(item.id, item.stock)}
          >
            <PlusIcon color={theme.white} weight="bold" size={20} />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default CartItemBtn;
