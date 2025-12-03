import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { View, ScrollView } from "react-native";
import { useSelector } from "react-redux";
import Navbar from "../../../layouts/Navbar";
import CustomBackBtn from "../../../shared/buttons/CustomBackBtn";
import { MapPinAreaIcon, MapPinIcon } from "phosphor-react-native";
import { useNavigation } from "@react-navigation/native";
import { useGetAddressesQuery } from "../../../../lib/redux/APIs/addressAPI";
import Loading from "../../../shared/Loading";
import AppText from "../../../shared/AppText";
import AddressCard from "../../../components/settings/AddressCard";
import { useState } from "react";
import AddressModal from "../../../components/settings/AddressModal";

const AddressScreen = () => {
  const { goBack } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const [isAddressModalVisible, setAddressModalVisible] = useState(false);
  const style = getStyle(theme);
  const {
    data: addresses,
    isLoading: isLoadingAddresses,
    error,
  } = useGetAddressesQuery();

  if (isLoadingAddresses) return <Loading visible={isLoadingAddresses} />;

  // console.log(addresses[0]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <CustomBackBtn text="Addresses" icon={MapPinIcon} />
          {addresses.length === 0 ? (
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
                onPress={() => setAddressModalVisible(true)}
              >
                <AppText style={style.addAddressTxt}>add address</AppText>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={style.cardsContainer}>
              {addresses.map((address) => (
                <AddressCard key={address.id} address={address} />
              ))}
              <TouchableOpacity
                style={style.addAddressBtn}
                activeOpacity={0.7}
                onPress={() => setAddressModalVisible(true)}
              >
                <AppText style={style.addAddressTxt}>add address</AppText>
              </TouchableOpacity>
            </View>
          )}
          <AddressModal
            visible={isAddressModalVisible}
            onClose={() => setAddressModalVisible(false)}
            title="Add New Address"
            confirmText="Save Address"
            cancelText="Cancel"
            theme={theme}
            onConfirm={(addressData) => {
              console.log("New Address:", addressData);
              // Handle saving the address
            }}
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

export default AddressScreen;
