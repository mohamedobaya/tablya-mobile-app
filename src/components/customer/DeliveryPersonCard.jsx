import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
  Platform,
} from "react-native";
import AppText from "../../shared/AppText";
import { useSelector } from "react-redux";
import { Image } from "react-native";
import { PhoneIcon, StarIcon } from "phosphor-react-native";
import {
  useGetDeliveryByUserIdQuery,
  useGetDeliveryPersonByIdQuery,
} from "../../../lib/redux/APIs/deliveryAPI";
import Loading from "../../shared/Loading";

const DeliveryPersonCard = ({ deliveryID }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const {
    data: user,
    isLoading,
    error,
  } = useGetDeliveryPersonByIdQuery(deliveryID);

  const handlePhoneCall = async (phoneNumber) => {
    if (!phoneNumber) {
      Alert.alert("Error", "Phone number not available");
      return;
    }

    // Remove any spaces or special characters from phone number
    const cleanedNumber = phoneNumber.replace(/[^0-9+]/g, "");
    const phoneUrl = `tel:${cleanedNumber}`;

    try {
      const supported = await Linking.canOpenURL(phoneUrl);

      if (supported) {
        await Linking.openURL(phoneUrl);
      } else {
        Alert.alert(
          "Unable to call",
          "Your device doesn't support phone calls"
        );
      }
    } catch (error) {
      console.error("Error making phone call:", error);
      Alert.alert("Error", "Failed to make phone call");
    }
  };

  if (isLoading) return <Loading visible={isLoading} />;

  if (error) {
    return (
      <View style={style.card}>
        <AppText style={style.deliveryName}>
          Failed to load delivery person
        </AppText>
      </View>
    );
  }

  return (
    <View>
      <AppText style={style.title}>Delivered by</AppText>
      <View style={style.card}>
        <Image
          source={{ uri: user?.users?.avatar_url }}
          style={style.deliveryImg}
        />
        <View style={style.deliveryDetails}>
          <AppText style={style.deliveryName}>{user?.users?.name}</AppText>
          <TouchableOpacity
            onPress={() => handlePhoneCall(user?.users?.phone)}
            style={style.phoneContainer}
          >
            <PhoneIcon size={18} color={theme.success} weight="fill" />
            <AppText style={style.deliveryPhone}>{user?.users?.phone}</AppText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    title: {
      fontWeight: "600",
      fontSize: 18,
      color: theme.textMain,
    },
    card: {
      backgroundColor: theme.success10a,
      marginVertical: 20,
      marginTop: 10,
      borderRadius: 16,
      flexDirection: "row",
      paddingVertical: 20,
      paddingHorizontal: 16,
      gap: 20,
      alignItems: "center",
    },
    deliveryImg: {
      width: 60,
      height: 60,
      backgroundColor: theme.bgMain,
      borderRadius: 35,
      borderWidth: 2,
      borderColor: theme.mainFixed,
    },
    deliveryName: {
      fontWeight: "400",
      fontSize: 16,
      textTransform: "capitalize",
      color: theme.textMain,
    },
    deliveryPhone: {
      fontWeight: "400",
      fontSize: 14,
      textDecorationLine: "underline",
      textTransform: "capitalize",
      color: theme.success,
    },
    phoneContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },
    deliveryDetails: {
      gap: 10,
    },
  });
};

export default DeliveryPersonCard;
