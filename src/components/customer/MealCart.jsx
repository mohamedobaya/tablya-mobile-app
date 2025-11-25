import { View, TouchableOpacity, StyleSheet } from "react-native";
import { MinusIcon, PlusIcon } from "phosphor-react-native";
import { useDispatch, useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import {
  addToCart,
  selectItemQuantity,
} from "../../../lib/redux/features/cartSlice";
import { useState } from "react";
import { showToast } from "../../shared/feedback/toasters";
import Divider from "../../shared/Divider";
import CookerPrepareCard from "./CookerPrepareCard";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";
import CartItemBtn from "../../shared/buttons/CartItemBtn";

const MealCart = ({ meal, cooker }) => {
  const dispatch = useDispatch();
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const itemQuantity = useSelector((state) =>
    selectItemQuantity(state, meal.id)
  );

  const [counter, setCounter] = useState(itemQuantity);

  const handleIncrease = () => {
    if (counter < meal.stock) setCounter(counter + 1);
    else if (counter === meal.stock)
      showToast("Maximum stock reached", `Can't get more ${meal.title}`);
  };
  const handleDecrease = () => {
    if (counter > 1) setCounter(counter - 1);
  };

  const handleAddToCart = (item) => {
    if (itemQuantity === 0) dispatch(addToCart(item));
    showToast(`${item.title} is added to cart`);
  };

  const handleBuyNow = (item) => {
    navigate(PATHS.CART_SCREEN);
  };

  // console.log(meal);
  // console.log(cooker);

  return (
    <>
      <View style={style.countContainer}>
        <AppText style={style.countTxt}>Count</AppText>
        {/* <View style={style.cartGroup}>
          <TouchableOpacity
            style={[style.quantityMinus, counter <= 1 && { opacity: 0.5 }]}
            onPress={handleDecrease}
          >
            <MinusIcon color={theme.textSub} weight="bold" size={20} />
          </TouchableOpacity>
          <AppText style={style.quantityTxt}>{counter}</AppText>
          <TouchableOpacity
            style={[
              style.quantityPlus,
              counter === meal.stock && { opacity: 0.5 },
            ]}
            onPress={handleIncrease}
          >
            <PlusIcon color={theme.white} weight="bold" size={20} />
          </TouchableOpacity>
        </View> */}
        {cooker.is_available && <CartItemBtn item={meal} />}
      </View>
      <Divider />
      <CookerPrepareCard cooker={cooker} />
      <TouchableOpacity
        style={style.addCartBtn}
        activeOpacity={0.7}
        onPress={() => handleAddToCart(meal)}
      >
        <AppText style={style.addCartTxt}>Add to cart</AppText>
      </TouchableOpacity>
      <TouchableOpacity
        style={[style.addCartBtn, { backgroundColor: "transparent" }]}
        activeOpacity={0.7}
        onPress={() => handleBuyNow(meal)}
      >
        <AppText style={[style.addCartTxt, { color: theme.mainFixed }]}>
          buy now
        </AppText>
      </TouchableOpacity>
    </>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    countContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    countTxt: {
      fontWeight: 600,
      fontSize: 18,
      color: theme.textMain,
    },
    cartGroup: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    quantityPlus: {
      backgroundColor: theme.mainFixed,
      borderColor: theme.mainFixed,
      borderRadius: 8,
      borderWidth: 1,
      padding: 2,
    },
    quantityMinus: {
      backgroundColor: "transparent",
      borderColor: theme.textSub,
      borderRadius: 8,
      borderWidth: 1,
      padding: 2,
    },
    quantityTxt: {
      color: theme.textMain,
    },
    addCartBtn: {
      backgroundColor: theme.mainFixed,
      alignItems: "center",
      paddingVertical: 16,
      paddingHorizontal: 16,
      borderRadius: 16,
      borderWidth: 2,
      borderColor: theme.mainFixed,
      marginBottom: 10,
    },
    addCartTxt: {
      fontWeight: 500,
      fontSize: 20,
      color: theme.white,
      textTransform: "capitalize",
    },
  });
};

export default MealCart;
