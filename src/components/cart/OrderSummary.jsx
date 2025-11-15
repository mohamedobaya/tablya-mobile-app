import { View, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { getOrderSummaryStyle } from "../../../assets/styles/cart/orderSummaryStyle";
import AppText from "../../shared/AppText";
import {
  ClockIcon,
  MapPinIcon,
  NoteIcon,
  PhoneIcon,
} from "phosphor-react-native";
import { useGetUserDataQuery } from "../../../lib/redux/APIs/authAPI";
import { convertTime } from "../../../lib/helper/timeConvert";
import Loading from "../../shared/Loading";
import { truncateText } from "../../../lib/helper/truncateText";
import { showToast } from "../../shared/feedback/toasters";
import { useCreateOrderMutation } from "../../../lib/redux/APIs/ordersAPI";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";
import { clearCart } from "../../../lib/redux/features/cartSlice";
import AppInput from "../../shared/AppInput";
import { useState } from "react";

const OrderSummary = () => {
  const dispatch = useDispatch();
  const { navigate } = useNavigation();
  const cart = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme.colors);
  const style = getOrderSummaryStyle(theme);
  const { data: user, isLoading, isError } = useGetUserDataQuery();
  const timestamp = Date.now();
  const date = new Date(timestamp).toISOString();
  const [notes, setNotes] = useState("");
  const deliveryFees = 20;
  // const discount = 20;
  // const deliveryFees = 20;

  const [
    createOrder,
    { isLoading: isOrderLoading, isError: isOrderError, error },
  ] = useCreateOrderMutation();

  const onCheckout = async () => {
    try {
      const orderPayload = {
        cooker_id: cart.cooker_id,
        subtotal: cart.totalPrice,
        delivery_fee: deliveryFees, // TODO: to be changed later
        discount: 0,
        address: user.address,
        notes: notes,
        payment_method: "cash", // TODO: to add other payment methods
        payment_status: "pending",
        items: cart.items,
      };
      const result = await createOrder(orderPayload).unwrap();

      // Success
      showToast("Order placed successfully!");
      dispatch(clearCart());
      // navigate(PATHS.CUSTOMER_MAIN_ROUTER, { orderId: result.id });
    } catch (error) {
      console.log("test");
      // Error
      showToast("Error", error.message || "Failed to place order");
      console.error("Order creation failed:", error);
    }

    // console.log(newOrder);
  };

  if (isLoading) return <Loading visible={isLoading} />;

  return (
    <View style={style.container}>
      <View style={style.header}>
        <AppText style={style.title}>Order Summary</AppText>
      </View>
      <View style={style.priceDetails}>
        <View style={style.priceElement}>
          <AppText style={style.priceTitle}>Subtotal</AppText>
          <AppText style={style.priceValue}>{cart.totalPrice} LE</AppText>
        </View>
        <View style={style.priceElement}>
          <AppText style={style.priceTitle}>Delivery Fee</AppText>
          <AppText style={style.priceValue}>{deliveryFees} LE</AppText>
        </View>
        <View style={style.priceElement}>
          <AppText style={style.priceTitleTotal}>Total</AppText>
          <AppText style={style.priceValueTotal}>
            {cart.totalPrice + deliveryFees} LE
          </AppText>
        </View>
      </View>
      <View style={style.divider} />
      <View style={style.deliveryCard}>
        <AppText style={style.deliveryTitle}>Delivery Information</AppText>
        <View style={style.deliveryInfo}>
          <View style={style.deliveryItem}>
            <MapPinIcon color={theme.mainFixed} weight="fill" />
            <AppText style={style.deliveryItemTxt}>
              {truncateText(user.address, 30)}
              {/* {user.address} */}
            </AppText>
          </View>
          <View style={style.deliveryItem}>
            <ClockIcon color={theme.mainFixed} weight="fill" />
            <AppText style={style.deliveryItemTxt}>{convertTime(date)}</AppText>
          </View>
          <View style={style.deliveryItem}>
            <PhoneIcon color={theme.mainFixed} weight="fill" />
            <AppText style={style.deliveryItemTxt}>{user.phone}</AppText>
          </View>
        </View>
      </View>
      <View style={style.divider} />
      {/* TODO: Payment Method later  */}
      {/* NOTE: Check with Atef how to use Stripe */}
      <View style={style.subSection}>
        <AppText style={style.subTitle}>Payment Methods</AppText>
        <AppText style={{ color: theme.textSub, textTransform: "capitalize" }}>
          only cash available for now !
        </AppText>
      </View>
      <View style={style.subSection}>
        <View>
          <AppInput
            label="Notes"
            isOptional={true}
            placeholder="Notes"
            value={notes}
            icon={NoteIcon}
            onChange={setNotes}
          />
        </View>
      </View>
      <TouchableOpacity
        style={style.checkOutBtn}
        activeOpacity={0.7}
        onPress={() => onCheckout()}
      >
        <AppText style={style.checkOutTxt}>checkout</AppText>
      </TouchableOpacity>
    </View>
  );
};

export default OrderSummary;
