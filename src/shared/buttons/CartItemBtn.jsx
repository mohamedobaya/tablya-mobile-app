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
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  selectItemQuantity,
} from "../../../lib/redux/features/cartSlice";
import AppText from "../AppText";
import { showToast } from "../feedback/toasters";
import CustomModal from "../feedback/CustomModal";
import { useState } from "react";

const CartItemBtn = ({ item }) => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.colors);
  const cart = useSelector((state) => state.cart);
  const style = getMenuStyle(theme);
  const itemQuantity = useSelector((state) =>
    selectItemQuantity(state, item.id)
  );
  const [showModal, setShowModal] = useState(false);
  // console.log(item, cart);

  // cart logic
  const handleAddToCart = (item) => {
    try {
      dispatch(addToCart(item));
      if (itemQuantity === 0) {
        showToast(`${item.title} is added to cart`);
      }
    } catch (error) {
      // showToast("Sorry", `${error.message}`);
      setShowModal(true);
    }
  };

  const handleIncreaseQuantity = (id, stock) => {
    if (itemQuantity < stock) dispatch(increaseQuantity(id));
    if (itemQuantity === item.stock) {
      showToast("Maximum stock reached", `Can't get more ${item.title}`);
    }
  };

  const handleDecreaseQuantity = (id) => {
    if (itemQuantity > 0) dispatch(decreaseQuantity(id));
  };

  // console.log(itemQuantity, item.stock);

  return (
    <View>
      <CustomModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        title="Old cart were be cleared !"
        message="You already have items from another restaurant in your cart. Adding this item will remove your current cart. Do you want to continue?"
        confirmText="Yes, Replace"
        cancelText="Cancel"
        onConfirm={() => {
          dispatch(clearCart());
          showToast("Old cart cleared!");
          handleAddToCart(item);
        }}
        theme={theme}
      />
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
