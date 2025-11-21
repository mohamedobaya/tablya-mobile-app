import { KeyboardAvoidingView, Platform, StyleSheet } from "react-native";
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

const AddressScreen = () => {
  const { goBack } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const {
    data: addresses,
    isLoading: isLoadingAddresses,
    error,
  } = useGetAddressesQuery();

  if (isLoadingAddresses) return <Loading visible={isLoadingAddresses} />;

  console.log(addresses[0]);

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
                weight="fill"
                color={theme.mainFixed}
              />
              <AppText style={style.fallbackTxt}>
                No address available !
              </AppText>
            </View>
          ) : (
            <View style={style.cardsContainer}>
              {addresses.map((address) => (
                <AddressCard key={address.id} address={address} />
              ))}
            </View>
          )}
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
  });
};

export default AddressScreen;
