import { StyleSheet, View } from "react-native";
import { useGetUserDataQuery } from "../../../lib/redux/APIs/authAPI";
import Loading from "../../shared/Loading";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import { ClockIcon, MapPinIcon, PhoneIcon } from "phosphor-react-native";
import { truncateText } from "../../../lib/helper/truncateText";
import { convertTime } from "../../../lib/helper/timeConvert";
import { useGetAddressesQuery } from "../../../lib/redux/APIs/addressAPI";

const DeliveryInfoCard = ({ date, address }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const { data: addresses, isLoading: isFetchingAddresses } =
    useGetAddressesQuery();

  const { data: user, isLoading, isError } = useGetUserDataQuery();
  if (isLoading || isFetchingAddresses) return <Loading visible={isLoading} />;

  // const orderAddress = `${addresses[0].building_no} ${addresses[0].street} ${addresses[0].city}`;

  return (
    <View style={style.deliveryCard}>
      <AppText style={style.deliveryTitle}>Delivery Information</AppText>
      <View style={style.deliveryInfo}>
        <View style={style.deliveryItem}>
          <MapPinIcon color={theme.info} weight="fill" />
          <AppText style={style.deliveryItemTxt}>
            {truncateText(address, 30)}
            {/* {user.address} */}
          </AppText>
        </View>
        <View style={style.deliveryItem}>
          <ClockIcon color={theme.info} weight="fill" />
          <AppText style={style.deliveryItemTxt}>{convertTime(date)}</AppText>
        </View>
        <View style={style.deliveryItem}>
          <PhoneIcon color={theme.info} weight="fill" />
          <AppText style={style.deliveryItemTxt}>{user.phone}</AppText>
        </View>
      </View>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    deliveryCard: {
      backgroundColor: theme.info10a,
      borderRadius: 16,
      padding: 20,
    },
    deliveryTitle: {
      fontWeight: 500,
      fontSize: 20,
      color: theme.textMain,
      marginBottom: 20,
    },
    deliveryInfo: {
      gap: 15,
    },
    deliveryItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingRight: 60,
    },
    deliveryItemTxt: {
      fontSize: 16,
      fontWeight: 300,
      color: theme.textMain,
      lineHeight: 25,
    },
  });
};

export default DeliveryInfoCard;
