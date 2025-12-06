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
import { useGetPlatformSettingsQuery } from "../../../lib/redux/APIs/settingsAPI";
import { useGetAddressesQuery } from "../../../lib/redux/APIs/addressAPI";
import AddressDropdown from "./AddressDropdown";

const OrderSummary = () => {
  const dispatch = useDispatch();
  const { navigate } = useNavigation();
  const cart = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme.colors);
  const style = getOrderSummaryStyle(theme);
  const { data: user, isLoading, isError } = useGetUserDataQuery();
  const { data: addresses, isLoading: isFetchingAddresses } =
    useGetAddressesQuery();

  const {
    data: settings,
    isLoading: isLoadingSettings,
    isError: isSettingsError,
  } = useGetPlatformSettingsQuery();

  const timestamp = Date.now();
  const date = new Date(timestamp).toISOString();
  const [notes, setNotes] = useState("");
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses?.[0]?.id || null
  );

  // Update selectedAddressId when addresses change and no address is selected
  if (selectedAddressId === null && addresses?.length > 0) {
    setSelectedAddressId(addresses[0].id);
  }

  const [
    createOrder,
    { isLoading: isOrderLoading, isError: isOrderError, error },
  ] = useCreateOrderMutation();

  // Show loading while either user or settings are loading
  if (isLoading || isLoadingSettings || isFetchingAddresses) {
    return <Loading visible={true} />;
  }

  // Handle errors
  if (isError || isSettingsError) {
    return (
      <View style={style.container}>
        <AppText style={style.title}>Failed to load data</AppText>
      </View>
    );
  }

  // console.log(addresses[0]);

  const selectedAddress = addresses?.find(
    (addr) => addr.id === selectedAddressId
  );
  const orderAddress = selectedAddress
    ? `${selectedAddress.building_no} ${selectedAddress.street} ${selectedAddress.city}`
    : "";

  // Safely destructure settings with default values
  const {
    default_delivery_fee: deliveryFees = 20,
    free_delivery_threshold: freeDeliveryThreshold = 100,
  } = settings || {};

  const calculatedDeliveryFees =
    cart.totalPrice >= freeDeliveryThreshold ? 0 : deliveryFees;

  const onCheckout = async () => {
    try {
      const orderPayload = {
        cooker_id: cart.cooker_id,
        subtotal: cart.totalPrice,
        delivery_fee: calculatedDeliveryFees,
        discount: 0,
        address: orderAddress,
        notes: notes,
        payment_method: "cash", // TODO: to add other payment methods
        payment_status: "pending",
        items: cart.items,
      };
      const result = await createOrder(orderPayload).unwrap();

      // Success
      showToast("Order placed successfully!");
      dispatch(clearCart());
      navigate(PATHS.CUSTOMER_MAIN_ROUTER);
      // navigate(PATHS.CUSTOMER_MAIN_ROUTER, { orderId: result.id });
    } catch (error) {
      console.log("test");
      // Error
      showToast("Error", error.message || "Failed to place order");
      console.error("Order creation failed:", error);
    }
  };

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
          <AppText style={style.priceValue}>
            {calculatedDeliveryFees} LE
          </AppText>
        </View>
        <View style={style.priceElement}>
          <AppText style={style.priceTitleTotal}>Total</AppText>
          <AppText style={style.priceValueTotal}>
            {cart.totalPrice + calculatedDeliveryFees} LE
          </AppText>
        </View>
      </View>
      <View style={style.divider} />
      <View style={style.deliveryCard}>
        <AppText style={style.deliveryTitle}>Delivery Information</AppText>
        <View style={style.deliveryInfo}>
          <View style={[style.deliveryItem, { flex: 1, width: "100%" }]}>
            <AddressDropdown
              addresses={addresses}
              selectedAddressId={selectedAddressId}
              onSelectAddress={setSelectedAddressId}
              theme={theme}
            />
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
