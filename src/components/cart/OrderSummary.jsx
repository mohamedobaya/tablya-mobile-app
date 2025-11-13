import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useSelector } from "react-redux";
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
import FormInput from "../forms/FormInput";
import { useForm } from "react-hook-form";

const OrderSummary = () => {
  const cart = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme.colors);
  const style = getOrderSummaryStyle(theme);
  const { data: user, isLoading, isError } = useGetUserDataQuery();
  const timestamp = Date.now();
  const date = new Date(timestamp).toISOString();

  // Set up react-hook-form
  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      notes: "",
    },
  });

  // Watch the notes value if you need it
  const notesValue = watch("notes");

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
          <AppText style={style.priceValue}>{cart.totalPrice} LE</AppText>
        </View>
        <View style={style.priceElement}>
          <AppText style={style.priceTitleTotal}>Total</AppText>
          <AppText style={style.priceValueTotal}>{cart.totalPrice} LE</AppText>
        </View>
      </View>
      <View style={style.divider} />
      <View style={style.deliveryCard}>
        <AppText style={style.deliveryTitle}>Delivery Information</AppText>
        <View style={style.deliveryInfo}>
          <View style={style.deliveryItem}>
            <MapPinIcon color={theme.mainFixed} weight="fill" />
            <AppText style={style.deliveryItemTxt}>
              {truncateText(user.address, 35)}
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
        <AppText>Add Payment Method here !!!!!!!!!!</AppText>
      </View>
      <View style={style.subSection}>
        <View style={style.subTitleContainer}>
          <AppText style={style.subTitle}>Notes</AppText>
          <AppText style={style.subOptional}>(optional)</AppText>
        </View>
        <View style={{ width: "110%", marginTop: -20 }}>
          <FormInput
            name="notes"
            control={control}
            icon={NoteIcon}
            placeholder="Add your notes (if you want)"
            autoCapitalize="none"
          />
        </View>
      </View>
      <TouchableOpacity style={style.checkOutBtn} activeOpacity={0.7}>
        <AppText style={style.checkOutTxt}>checkout</AppText>
      </TouchableOpacity>
    </View>
  );
};

export default OrderSummary;
