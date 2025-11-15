import { View, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import { getCartStyle } from "../../../../assets/styles/cart/cartStyle";
import CartList from "../../../components/cart/CartList";
import OrderSummary from "../../../components/cart/OrderSummary";

const CartScreen = () => {
  const cart = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme.colors);
  const style = getCartStyle(theme);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <Navbar />
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 20 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={style.container}>
            <CartList />
            {cart.items.length !== 0 && <OrderSummary />}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CartScreen;
