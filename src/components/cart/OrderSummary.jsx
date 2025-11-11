import { View, Text } from "react-native";
import React from "react";
import { useSelector } from "react-redux";
import { getOrderSummaryStyle } from "../../../assets/styles/cart/orderSummaryStyle";
import AppText from "../../shared/AppText";
import { ClockIcon, MapPinIcon, PhoneIcon } from "phosphor-react-native";
import { useGetUserDataQuery } from "../../../lib/redux/APIs/authAPI";
import { convertTime } from "../../../lib/helper/timeConvert";
import Loading from "../../shared/Loading";

const OrderSummary = () => {
  const cart = useSelector((state) => state.cart);
  const theme = useSelector((state) => state.theme.colors);
  const style = getOrderSummaryStyle(theme);
  const { data: user, isLoading, isError } = useGetUserDataQuery();
  const timestamp = Date.now();
  const date = new Date(timestamp).toISOString();
  // console.log(timestamp);
  // console.log(date);

  if (isLoading) return <Loading visible={isLoading} />;
  // console.log(user);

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
            <AppText style={style.deliveryItemTxt}>{user.address}</AppText>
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
    </View>
  );
};

export default OrderSummary;
