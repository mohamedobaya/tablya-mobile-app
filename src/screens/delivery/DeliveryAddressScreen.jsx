import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, ScrollView } from "react-native";
import { useSelector } from "react-redux";
// import Navbar from "../../../layouts/Navbar";
import Navbar from "../../layouts/Navbar";
import CustomBackBtn from "../../shared/buttons/CustomBackBtn";
import { MapPinAreaIcon, MapPinIcon, PencilIcon } from "phosphor-react-native";
import { useNavigation } from "@react-navigation/native";
import { useGetAddressesQuery } from "../../../lib/redux/APIs/addressAPI";
import Loading from "../../shared/Loading";
import AppText from "../../shared/AppText";
import AddressCard from "../../components/settings/AddressCard";
import { useState } from "react";
// import AddressModal from "../../components/settings/AddressModal";
import AddressModal from "../../components/settings/AddressModal";
import LocationDetectionModal from "../../components/delivery/LocationDetectionModal";
import {
  useGetDeliveryPersonByIdQuery,
  useUpdateDeliveryLocationMutation,
} from "../../../lib/redux/APIs/deliveryAPI";

const DeliveryAddressScreen = () => {
  const { goBack } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const [isAddressModalVisible, setAddressModalVisible] = useState(false);
  const [isLocationModalVisible, setLocationModalVisible] = useState(false);
  const style = getStyle(theme);
  const { userData } = useSelector((state) => state.auth);
  const {
    data: addresses,
    isLoading: isLoadingAddresses,
    error,
  } = useGetAddressesQuery();

  const { data: deliveryData, isLoading: isFetchingDeliveryData } =
    useGetDeliveryPersonByIdQuery(userData.user.id);

  const [updateDeliveryLocation, { isLoading: isUpdatingLocation }] =
    useUpdateDeliveryLocationMutation();

  const handleLocationDetected = async (city, location) => {
    try {
      await updateDeliveryLocation({
        userId: userData.user.id,
        city,
        currentLocation: JSON.stringify(location),
      }).unwrap();
    } catch (err) {
      console.error("Error updating delivery location:", err);
    }
  };

  if (isLoadingAddresses) return <Loading visible={isLoadingAddresses} />;

  console.log(deliveryData);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <CustomBackBtn text="Addresses" icon={MapPinIcon} />
          {deliveryData?.city ? (
            <View>
              <View style={style.currentLocationTxtContainer}>
                <AppText style={style.currentLocationTxt}>
                  You are currently in
                </AppText>
              </View>
              <View style={[style.locationCard]}>
                <MapPinAreaIcon
                  size={40}
                  weight="duotone"
                  color={theme.mainFixed}
                />
                <AppText style={[style.fallbackTxt, { fontWeight: 800 }]}>
                  {deliveryData.city}
                </AppText>
                <TouchableOpacity
                  style={{ marginLeft: "auto" }}
                  activeOpacity={0.7}
                  onPress={() => setLocationModalVisible(true)}
                >
                  <PencilIcon
                    size={25}
                    weight="duotone"
                    color={theme.textSub}
                  />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={style.fallbackCard}>
              <MapPinAreaIcon
                size={100}
                weight="duotone"
                color={theme.mainFixed}
              />
              <AppText style={style.fallbackTxt}>
                No address available !
              </AppText>
              <TouchableOpacity
                style={style.addAddressBtn}
                activeOpacity={0.7}
                onPress={() => setLocationModalVisible(true)}
              >
                <AppText style={style.addAddressTxt}>add address</AppText>
              </TouchableOpacity>
            </View>
          )}

          <LocationDetectionModal
            visible={isLocationModalVisible}
            onClose={() => setLocationModalVisible(false)}
            onLocationDetected={handleLocationDetected}
            theme={theme}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    fallbackCard: {
      marginHorizontal: "auto",
      width: "95%",
      borderRadius: 16,
      backgroundColor: theme.bgThird,
      gap: 10,
      alignItems: "center",
      marginVertical: 50,
      padding: 32,
    },
    currentLocationTxtContainer: {
      marginHorizontal: "auto",
      width: "95%",
      marginTop: 10,
    },
    currentLocationTxt: {
      fontSize: 16,
      color: theme.textSub,
    },
    locationCard: {
      marginHorizontal: "auto",
      width: "95%",
      borderRadius: 16,
      backgroundColor: theme.bgThird,
      gap: 10,
      alignItems: "center",
      marginVertical: 10,
      padding: 32,
      borderWidth: 2,
      borderColor: theme.mainFixed,
      flexDirection: "row",
    },
    fallbackTxt: {
      color: theme.textMain,
      fontSize: 22,
    },
    cardsContainer: {
      width: "95%",
      padding: 16,
      borderRadius: 16,
      alignSelf: "center",
      alignItems: "center",
      gap: 10,
      backgroundColor: theme.bgThird,
    },
    addAddressBtn: {
      width: "100%",
      alignItems: "center",
      justifyContent: "center",
      marginVertical: 20,
      paddingVertical: 16,
      borderWidth: 2,
      borderColor: theme.mainFixed,
      borderRadius: 16,
      backgroundColor: theme.mainFixed,
    },
    addAddressTxt: {
      textTransform: "capitalize",
      color: theme.white,
    },
  });
};

export default DeliveryAddressScreen;
