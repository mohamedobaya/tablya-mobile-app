import React, { useState } from "react";
import {
  Modal,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  Alert,
} from "react-native";
// Import the Expo Location package
import * as Location from "expo-location";
import {
  useAddAddressMutation,
  useUpdateAddressMutation,
} from "../../../lib/redux/APIs/addressAPI"; // <-- Imported RTK Query Hooks

import {
  MapPinIcon,
  HouseIcon,
  BuildingsIcon,
  SuitcaseIcon,
  CircleIcon,
  RadioButtonIcon,
  SpinnerGapIcon,
} from "phosphor-react-native";
import AppText from "../../shared/AppText";

const AddressModal = ({
  visible,
  onClose,
  title = "Add New Address",
  confirmText = "Save Address",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  theme,
  initialAddress = null,
}) => {
  // --- Form State ---
  const [label, setLabel] = useState(initialAddress?.label || "");
  const [city, setCity] = useState(initialAddress?.city || "");
  const [area, setArea] = useState(initialAddress?.area || "");
  const [street, setStreet] = useState(initialAddress?.street || "");
  const [buildingNumber, setBuildingNumber] = useState(
    initialAddress?.building_no || ""
  );
  const [floor, setFloor] = useState(initialAddress?.floor || "");
  const [apartment, setApartment] = useState(initialAddress?.apartment || "");
  const [isPrimary, setIsPrimary] = useState(
    initialAddress?.is_default || false
  );

  // --- Location & UI State ---
  const [useCurrentLocation, setUseCurrentLocation] = useState(false);
  const [latitude, setLatitude] = useState(initialAddress?.latitude || null); // <-- New
  const [longitude, setLongitude] = useState(initialAddress?.longitude || null); // <-- New
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);

  const [errors, setErrors] = useState({
    label: "",
    city: "",
    area: "",
    street: "",
    buildingNumber: "",
  });

  // --- RTK Query Mutations ---
  const [addAddress, { isLoading: isAdding }] = useAddAddressMutation();
  const [updateAddress, { isLoading: isUpdating }] = useUpdateAddressMutation();

  const isSaving = isAdding || isUpdating; // Combined saving state

  const styles = getStyles(theme);

  const labelOptions = [
    { id: "home", label: "Home", icon: HouseIcon },
    { id: "work", label: "Work", icon: BuildingsIcon },
    { id: "department", label: "Department", icon: SuitcaseIcon },
  ];

  const validateForm = () => {
    const newErrors = {
      label: "",
      city: "",
      area: "",
      street: "",
      buildingNumber: "",
    };
    let isValid = true;

    if (!label) {
      newErrors.label = "Please select an address label";
      isValid = false;
    }

    if (city.trim().length === 0) {
      newErrors.city = "City is required";
      isValid = false;
    }

    if (area.trim().length === 0) {
      newErrors.area = "Area is required";
      isValid = false;
    }

    if (street.trim().length === 0) {
      newErrors.street = "Street is required";
      isValid = false;
    }

    if (buildingNumber.trim().length === 0) {
      newErrors.buildingNumber = "Building number is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleConfirm = async () => {
    // Made async
    if (!validateForm() || isSaving) {
      return;
    }

    const addressData = {
      label,
      city: city.trim(),
      area: area.trim(),
      street: street.trim(),
      buildingNumber: buildingNumber.trim(),
      floor: floor.trim(),
      apartment: apartment.trim(),
      latitude: latitude, // Use state
      longitude: longitude, // Use state
      isPrimary,
    };

    try {
      if (initialAddress?.id) {
        // --- Update existing address ---
        const updatePayload = {
          id: initialAddress.id,
          ...addressData,
        };
        const result = await updateAddress(updatePayload).unwrap();
        Alert.alert(
          "Success",
          result.message || "Address updated successfully."
        );
      } else {
        // --- Add new address ---
        const result = await addAddress(addressData).unwrap();
        Alert.alert("Success", result.message || "Address added successfully.");
      }
    } catch (err) {
      console.error("Database operation failed:", err);
      const errorMessage =
        err.data?.message ||
        err.error ||
        "Failed to save address. Please check your connection and try again.";
      Alert.alert("Error Saving Address", errorMessage);
      return; // Stop closing modal if DB fails
    }

    if (onConfirm) {
      // Pass the complete payload to the parent handler if needed
      onConfirm({
        ...addressData,
        use_current_location: useCurrentLocation,
      });
    }

    if (onClose) onClose();
    resetForm();
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    if (onClose) onClose();
    resetForm();
  };

  const resetForm = () => {
    setLabel("");
    setCity("");
    setArea("");
    setStreet("");
    setBuildingNumber("");
    setFloor("");
    setApartment("");
    setUseCurrentLocation(false);
    setIsPrimary(false);
    setLatitude(null); // Reset latitude
    setLongitude(null); // Reset longitude
    setIsLoadingLocation(false);
    setErrors({
      label: "",
      city: "",
      area: "",
      street: "",
      buildingNumber: "",
    });
  };

  const handleLabelSelect = (labelId) => {
    setLabel(labelId);
    if (errors.label) {
      setErrors({ ...errors, label: "" });
    }
  };

  /**
   * Attempts to get the current location using the Expo Location package
   * and reverse geocode it to fill the address fields. Includes a mock fallback.
   */
  const getCurrentLocation = async () => {
    setIsLoadingLocation(true);
    const currentPlatform = Platform.OS;
    console.log(
      `[Expo Location] Attempting to get location on platform: ${currentPlatform}`
    );

    // --- MOCK DATA FALLBACK FOR SIMULATED ENVIRONMENTS ---
    if (!Location || !Location.requestForegroundPermissionsAsync) {
      console.warn(
        "[Expo Location] Mocking location data. Expo Location API not available."
      );

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const mockAddress = {
        city: "Canvas City",
        area: "Simulated District",
        street: "Mock Street",
        house_number: "42",
        latitude: 30.0444, // Mock Lat
        longitude: 31.2357, // Mock Lng
      };

      setCity(mockAddress.city);
      setArea(mockAddress.area);
      setStreet(mockAddress.street);
      setBuildingNumber(mockAddress.house_number);
      setLatitude(mockAddress.latitude); // <-- Set Mock Latitude
      setLongitude(mockAddress.longitude); // <-- Set Mock Longitude
      setUseCurrentLocation(true);
      setIsLoadingLocation(false);
      setErrors({
        ...errors,
        city: "",
        area: "",
        street: "",
        buildingNumber: "",
      });
      Alert.alert(
        "Location Mocked",
        "Address fields filled with mock data for testing UI flow."
      );
      return;
    }
    // ----------------------------------------------------

    try {
      // 1. Request/Check Foreground Permissions (Cross-platform using Expo)
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        console.log("[Expo Location] Permission denied.");
        Alert.alert(
          "Permission Required",
          "Location access was denied. Please enable it in your device settings."
        );
        setIsLoadingLocation(false);
        return;
      }

      // 2. Get the current position
      const position = await Location.getCurrentPositionAsync({
        enableHighAccuracy: true,
        timeout: 15000,
        accuracy: Location.Accuracy.High,
      });

      const { latitude: lat, longitude: lng } = position.coords;
      console.log(`[Expo Location] Got coordinates: ${lat}, ${lng}`);

      // Store the coordinates for the mutation payload
      setLatitude(lat); // <-- Store actual Latitude
      setLongitude(lng); // <-- Store actual Longitude

      // 3. Reverse geocode using OpenStreetMap Nominatim API
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`,
        {
          headers: {
            "User-Agent": `AddressModalApp/${currentPlatform}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch address from geocoding service: ${response.status}`
        );
      }

      const data = await response.json();
      const address = data.address;

      // 4. Fill in the form fields with the geocoded address
      if (address) {
        // City/Town/Village
        if (address.city || address.town || address.village) {
          setCity(address.city || address.town || address.village || "");
        }

        // Area/District/Suburb
        if (address.suburb || address.neighbourhood || address.quarter) {
          setArea(
            address.suburb || address.neighbourhood || address.quarter || ""
          );
        }

        // Street/Road
        if (address.road) {
          setStreet(address.road || "");
        }

        // Building/House Number
        if (address.house_number) {
          setBuildingNumber(address.house_number || "");
        }

        // Clear errors for fields that were filled
        setErrors({
          ...errors,
          city: "",
          area: "",
          street: "",
          buildingNumber: address.house_number ? "" : errors.buildingNumber,
        });
        console.log(
          `[Expo Location] Successfully filled address on ${currentPlatform}`
        );
      } else {
        console.warn(
          `[Expo Location] Reverse geocoding failed to return a full address on ${currentPlatform}`
        );
      }

      setUseCurrentLocation(true);
    } catch (error) {
      console.error(`[Expo Location] Error on ${currentPlatform}:`, error);

      let errorMessage = "Unable to get your current location.";

      // Expo Location specific error handling
      if (error.code === "E_LOCATION_SETTINGS_UNSATISFIED") {
        errorMessage =
          "Location services are disabled on your device. Please enable GPS/Location settings.";
      } else if (error.code === "E_LOCATION_TIMEOUT") {
        errorMessage =
          "Location request timed out. Please try again or check signal.";
      } else if (error.message.includes("permission denied")) {
        errorMessage = "Location permission denied. Please check app settings.";
      } else if (error instanceof TypeError) {
        errorMessage =
          "An unexpected network error occurred (Geocoding API failed).";
      }

      Alert.alert("Location Error", errorMessage);
      setUseCurrentLocation(false);
      setLatitude(null); // Clear coordinates on failure
      setLongitude(null); // Clear coordinates on failure
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const handleLocationToggle = () => {
    if (!useCurrentLocation) {
      getCurrentLocation();
    } else {
      setUseCurrentLocation(false);
      // Clear coordinates and address fields when toggling off
      setLatitude(null);
      setLongitude(null);
      setCity("");
      setArea("");
      setStreet("");
      setBuildingNumber("");
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={onClose}
        >
          <View style={styles.modalWrapper}>
            <TouchableOpacity
              activeOpacity={1}
              onPress={(e) => e.stopPropagation()}
            >
              <View style={styles.modalContainer}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.scrollContent}
                  keyboardShouldPersistTaps="handled"
                  nestedScrollEnabled={true}
                >
                  {/* Title */}
                  {title && (
                    <View style={styles.headerContainer}>
                      <MapPinIcon
                        size={24}
                        color={theme?.mainFixed || "#007AFF"}
                        weight="fill"
                      />
                      <AppText style={styles.title}>{title}</AppText>
                    </View>
                  )}

                  {/* Label Selector */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>Address Label *</AppText>
                    <View style={styles.labelsContainer}>
                      {labelOptions.map((option) => {
                        const Icon = option.icon;
                        const isSelected = label === option.id;

                        return (
                          <TouchableOpacity
                            key={option.id}
                            style={[
                              styles.labelButton,
                              isSelected && styles.labelButtonSelected,
                              errors.label &&
                                !isSelected &&
                                styles.labelButtonError,
                            ]}
                            onPress={() => handleLabelSelect(option.id)}
                            activeOpacity={0.7}
                          >
                            <Icon
                              size={20}
                              color={
                                isSelected
                                  ? theme?.white || "#fff"
                                  : theme?.textMain || "#000"
                              }
                              weight={isSelected ? "fill" : "bold"}
                            />
                            <AppText
                              style={[
                                styles.labelText,
                                isSelected && styles.labelTextSelected,
                              ]}
                            >
                              {option.label}
                            </AppText>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                    {errors.label ? (
                      <AppText style={styles.errorText}>{errors.label}</AppText>
                    ) : null}
                  </View>

                  {/* City Input */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>City *</AppText>
                    <TextInput
                      style={[
                        styles.input,
                        errors.city ? styles.inputError : null,
                      ]}
                      placeholder="Enter city name"
                      placeholderTextColor={theme?.textSub || "#999"}
                      value={city}
                      onChangeText={(text) => {
                        setCity(text);
                        if (errors.city) setErrors({ ...errors, city: "" });
                      }}
                    />
                    {errors.city ? (
                      <AppText style={styles.errorText}>{errors.city}</AppText>
                    ) : null}
                  </View>

                  {/* Area Input */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>Area *</AppText>
                    <TextInput
                      style={[
                        styles.input,
                        errors.area ? styles.inputError : null,
                      ]}
                      placeholder="Enter area/district"
                      placeholderTextColor={theme?.textSub || "#999"}
                      value={area}
                      onChangeText={(text) => {
                        setArea(text);
                        if (errors.area) setErrors({ ...errors, area: "" });
                      }}
                    />
                    {errors.area ? (
                      <AppText style={styles.errorText}>{errors.area}</AppText>
                    ) : null}
                  </View>

                  {/* Street Input */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>Street *</AppText>
                    <TextInput
                      style={[
                        styles.input,
                        errors.street ? styles.inputError : null,
                      ]}
                      placeholder="Enter street name"
                      placeholderTextColor={theme?.textSub || "#999"}
                      value={street}
                      onChangeText={(text) => {
                        setStreet(text);
                        if (errors.street) setErrors({ ...errors, street: "" });
                      }}
                    />
                    {errors.street ? (
                      <AppText style={styles.errorText}>
                        {errors.street}
                      </AppText>
                    ) : null}
                  </View>

                  {/* Building Number Input */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>Building Number *</AppText>
                    <TextInput
                      style={[
                        styles.input,
                        errors.buildingNumber ? styles.inputError : null,
                      ]}
                      placeholder="Enter building number"
                      placeholderTextColor={theme?.textSub || "#999"}
                      value={buildingNumber}
                      onChangeText={(text) => {
                        setBuildingNumber(text);
                        if (errors.buildingNumber)
                          setErrors({ ...errors, buildingNumber: "" });
                      }}
                      keyboardType="numeric"
                    />
                    {errors.buildingNumber ? (
                      <AppText style={styles.errorText}>
                        {errors.buildingNumber}
                      </AppText>
                    ) : null}
                  </View>

                  {/* Floor Input (Optional) */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>Floor (Optional)</AppText>
                    <TextInput
                      style={styles.input}
                      placeholder="Enter floor number"
                      placeholderTextColor={theme?.textSub || "#999"}
                      value={floor}
                      onChangeText={setFloor}
                      keyboardType="numeric"
                    />
                  </View>

                  {/* Apartment Input (Optional) */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>Apartment (Optional)</AppText>
                    <TextInput
                      style={styles.input}
                      placeholder="Enter apartment number"
                      placeholderTextColor={theme?.textSub || "#999"}
                      value={apartment}
                      onChangeText={setApartment}
                    />
                  </View>

                  {/* Use Current Location Toggle */}
                  <TouchableOpacity
                    style={styles.toggleRow}
                    onPress={handleLocationToggle}
                    activeOpacity={0.7}
                    disabled={isLoadingLocation}
                  >
                    {isLoadingLocation ? (
                      <SpinnerGapIcon
                        size={24}
                        color={theme?.mainFixed || "#007AFF"}
                        weight="bold"
                      />
                    ) : useCurrentLocation ? (
                      <RadioButtonIcon
                        size={24}
                        color={theme?.mainFixed || "#007AFF"}
                        weight="fill"
                      />
                    ) : (
                      <CircleIcon
                        size={24}
                        color={theme?.textSub || "#999"}
                        weight="regular"
                      />
                    )}
                    <AppText style={styles.toggleText}>
                      {isLoadingLocation
                        ? "Getting location..."
                        : "Use Current Location"}
                    </AppText>
                  </TouchableOpacity>

                  {/* Set as Primary Toggle */}
                  <TouchableOpacity
                    style={styles.toggleRow}
                    onPress={() => setIsPrimary(!isPrimary)}
                    activeOpacity={0.7}
                  >
                    {isPrimary ? (
                      <RadioButtonIcon
                        size={24}
                        color={theme?.mainFixed || "#007AFF"}
                        weight="fill"
                      />
                    ) : (
                      <CircleIcon
                        size={24}
                        color={theme?.textSub || "#999"}
                        weight="regular"
                      />
                    )}
                    <AppText style={styles.toggleText}>
                      Set as Primary Address
                    </AppText>
                  </TouchableOpacity>

                  {/* Buttons */}
                  <View style={styles.buttonContainer}>
                    <TouchableOpacity
                      style={styles.cancelButton}
                      onPress={handleCancel}
                      activeOpacity={0.7}
                      disabled={isSaving}
                    >
                      <AppText style={styles.cancelButtonText}>
                        {cancelText}
                      </AppText>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.confirmButton}
                      onPress={handleConfirm}
                      activeOpacity={0.7}
                      disabled={isSaving || isLoadingLocation} // Disable if saving or fetching location
                    >
                      <AppText style={styles.confirmButtonText}>
                        {isSaving ? "Saving..." : confirmText}
                      </AppText>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </View>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const getStyles = (theme) => {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.7)",
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: 20,
    },
    modalWrapper: {
      width: "90%",
      maxWidth: 450,
      maxHeight: "90%",
    },
    modalContainer: {
      width: "100%",
      maxHeight: "100%",
      backgroundColor: theme?.bgThird || "#fff",
      borderRadius: 16,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    scrollContent: {
      padding: 24,
      ...(Platform.OS === "android" && {
        paddingBottom: 40,
      }),
    },
    headerContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 24,
      gap: 12,
    },
    title: {
      fontSize: 20,
      fontWeight: "600",
      color: theme?.textMain || "#000",
      textTransform: "capitalize",
    },
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 14,
      fontWeight: "500",
      marginBottom: 8,
      color: theme?.textMain || "#000",
    },
    input: {
      borderWidth: 1,
      borderColor: theme?.textMain10a || "#E0E0E0",
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      color: theme?.textMain || "#000",
      backgroundColor: theme?.bgMain || "#fff",
    },
    inputError: {
      borderColor: theme?.danger || "#FF3B30",
      borderWidth: 2,
    },
    labelsContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    labelButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      padding: 8,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme?.textMain10a || "#E0E0E0",
      backgroundColor: theme?.bgMain || "#fff",
      gap: 5,
      //   flex: 1,
      marginHorizontal: 4,
    },
    labelButtonSelected: {
      backgroundColor: theme?.mainFixed || "#007AFF",
      borderColor: theme?.mainFixed || "#007AFF",
    },
    labelButtonError: {
      borderColor: theme?.danger || "#FF3B30",
    },
    labelText: {
      fontSize: 13,
      fontWeight: "500",
      color: theme?.textMain || "#000",
    },
    labelTextSelected: {
      color: theme?.white || "#fff",
    },
    toggleRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 12,
      gap: 12,
      marginBottom: 12,
    },
    toggleText: {
      fontSize: 16,
      fontWeight: "400",
      color: theme?.textMain || "#000",
    },
    errorText: {
      color: theme?.danger || "#FF3B30",
      fontSize: 12,
      marginTop: 4,
      fontWeight: "400",
    },
    buttonContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      marginTop: 12,
    },
    cancelButton: {
      flex: 1,
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: theme?.textSub || "#999",
    },
    confirmButton: {
      flex: 1,
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme?.mainFixed || "#007AFF",
    },
    cancelButtonText: {
      fontSize: 16,
      fontWeight: "500",
      color: theme?.textSub || "#666",
    },
    confirmButtonText: {
      fontSize: 16,
      fontWeight: "500",
      color: theme?.white || "#fff",
    },
  });
};

export default AddressModal;
