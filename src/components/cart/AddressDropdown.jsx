import { useState } from "react";
import {
  View,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from "react-native";
import { CaretDownIcon, MapPinIcon, PlusIcon } from "phosphor-react-native";
import AppText from "../../shared/AppText";
import * as Location from "expo-location";
import { useAddAddressMutation } from "../../../lib/redux/APIs/addressAPI";
import { showToast } from "../../shared/feedback/toasters";

const AddressDropdown = ({
  addresses,
  selectedAddressId,
  onSelectAddress,
  theme,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const style = getStyle(theme);
  const [addAddress] = useAddAddressMutation();

  const selectedAddress = addresses?.find(
    (addr) => addr.id === selectedAddressId
  );

  const displayText = selectedAddress
    ? `${selectedAddress.building_no} ${selectedAddress.street}`
    : "Select Address";

  const detectCurrentLocation = async () => {
    try {
      setIsDetectingLocation(true);
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        showToast(
          "Permission Denied",
          "Location permission is required to detect your current address",
          "error"
        );
        setIsDetectingLocation(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const { latitude, longitude } = location.coords;

      // Reverse geocode using OpenStreetMap Nominatim API
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
      );
      const data = await response.json();

      const address = data.address || {};
      const city = address.city || address.town || address.county || "Unknown";
      const area =
        address.suburb || address.neighbourhood || address.district || "";
      const street = address.road || address.street || "";
      const buildingNo = address.house_number || "";

      // Check if address already exists
      const addressExists = addresses?.some(
        (addr) =>
          addr.building_no === buildingNo &&
          addr.street === street &&
          addr.city === city
      );

      if (addressExists) {
        showToast("Address Exists", "This location is already saved", "info");
        setIsDetectingLocation(false);
        return;
      }

      // Save the detected address
      const savedAddress = await addAddress({
        label: "Current Location",
        city: city,
        area: area,
        street: street,
        buildingNumber: buildingNo,
        floor: "",
        apartment: "",
        latitude: latitude,
        longitude: longitude,
        isPrimary: true,
      }).unwrap();

      // Select the newly added address immediately
      if (savedAddress?.id) {
        // Call parent callback to update the selected address
        onSelectAddress(savedAddress.id);

        // Show success
        showToast(
          "Success",
          "Current location added as primary address",
          "success"
        );

        // Close modal to show the newly selected address
        setIsOpen(false);
      }
    } catch (error) {
      console.error("Error detecting location:", error);
      showToast(
        "Error",
        "Failed to detect current location. Please try again.",
        "error"
      );
    } finally {
      setIsDetectingLocation(false);
    }
  };

  return (
    <View style={style.container}>
      <TouchableOpacity
        style={style.dropdown}
        activeOpacity={0.7}
        onPress={() => setIsOpen(true)}
      >
        <View style={style.dropdownContent}>
          <MapPinIcon color={theme.mainFixed} weight="fill" size={20} />
          <AppText style={style.dropdownText}>{displayText}</AppText>
        </View>
        <CaretDownIcon
          color={theme.textSub}
          weight="bold"
          size={20}
          style={{ transform: [{ rotate: isOpen ? "180deg" : "0deg" }] }}
        />
      </TouchableOpacity>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity
          style={style.overlay}
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <View style={style.modalContent}>
            <TouchableOpacity
              style={[
                style.addLocationBtn,
                isDetectingLocation && { opacity: 0.5 },
              ]}
              onPress={detectCurrentLocation}
              disabled={isDetectingLocation}
              activeOpacity={0.7}
            >
              <PlusIcon color={theme.white} weight="bold" size={20} />
              <AppText style={style.addLocationBtnText}>
                {isDetectingLocation ? "Detecting..." : "Add Current Location"}
              </AppText>
            </TouchableOpacity>

            <ScrollView style={style.optionsList}>
              {addresses?.map((address) => (
                <TouchableOpacity
                  key={address.id}
                  style={[
                    style.option,
                    selectedAddressId === address.id && style.selectedOption,
                  ]}
                  onPress={() => {
                    onSelectAddress(address.id);
                    setIsOpen(false);
                  }}
                  activeOpacity={0.7}
                >
                  <MapPinIcon
                    color={
                      selectedAddressId === address.id
                        ? theme.mainFixed
                        : theme.textSub
                    }
                    weight="fill"
                    size={18}
                  />
                  <View style={style.optionTextContainer}>
                    <AppText
                      style={[
                        style.optionMainText,
                        selectedAddressId === address.id &&
                          style.selectedOptionText,
                      ]}
                    >
                      {address.building_no} {address.street}
                    </AppText>
                    <AppText
                      style={[
                        style.optionSubText,
                        selectedAddressId === address.id &&
                          style.selectedOptionSubText,
                      ]}
                    >
                      {address.city}
                    </AppText>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const getStyle = (theme) =>
  StyleSheet.create({
    container: {
      width: "100%",
    },
    dropdown: {
      //   width: "100%",

      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: 16,
      backgroundColor: theme.bgThird,
      borderWidth: 1,
      borderColor: theme.border1,
    },
    dropdownContent: {
      width: "100%",
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    dropdownText: {
      color: theme.textMain,
      fontSize: 14,
      fontWeight: "500",
    },
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "flex-end",
    },
    modalContent: {
      backgroundColor: theme.bgThird,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      maxHeight: "70%",
      paddingTop: 12,
    },
    addLocationBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      marginHorizontal: 12,
      marginBottom: 12,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      backgroundColor: theme.mainFixed,
    },
    addLocationBtnText: {
      color: theme.white,
      fontSize: 14,
      fontWeight: "600",
      textTransform: "capitalize",
    },
    optionsList: {
      paddingHorizontal: 12,
      paddingBottom: 12,
    },
    option: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingVertical: 12,
      paddingHorizontal: 10,
      borderRadius: 8,
      marginBottom: 8,
      backgroundColor: theme.bgMain,
    },
    selectedOption: {
      backgroundColor: theme.mainFixed10a,
      borderWidth: 1,
      borderColor: theme.mainFixed,
    },
    optionTextContainer: {
      flex: 1,
      gap: 2,
    },
    optionMainText: {
      color: theme.textMain,
      fontSize: 14,
      fontWeight: "500",
    },
    selectedOptionText: {
      color: theme.mainFixed,
      fontWeight: "600",
    },
    optionSubText: {
      color: theme.textSub,
      fontSize: 12,
    },
    selectedOptionSubText: {
      color: theme.mainFixed,
    },
  });

export default AddressDropdown;
