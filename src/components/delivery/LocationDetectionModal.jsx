import { useState, useEffect } from "react";
import {
  Modal,
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  Alert,
} from "react-native";
import * as Location from "expo-location";
import AppText from "../../shared/AppText";
import {
  MapPinIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "phosphor-react-native";
import { useAddAddressMutation } from "../../../lib/redux/APIs/addressAPI";

const LocationDetectionModal = ({
  visible,
  onClose,
  onLocationDetected,
  theme,
}) => {
  const [detectedCity, setDetectedCity] = useState(null);
  const [detectedLocation, setDetectedLocation] = useState(null);
  const [detectedAddress, setDetectedAddress] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [addAddress] = useAddAddressMutation();

  useEffect(() => {
    if (visible) {
      detectLocation();
    } else {
      setDetectedCity(null);
      setDetectedLocation(null);
      setDetectedAddress(null);
      setError(null);
      setIsLoading(false);
    }
  }, [visible]);

  const detectLocation = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setError("Permission to access location was denied");
        setIsLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        enableHighAccuracy: true,
        timeout: 15000,
        accuracy: Location.Accuracy.High,
      });

      const { latitude: lat, longitude: lng } = location.coords;

      // Store the location coordinates
      setDetectedLocation({
        latitude: lat,
        longitude: lng,
      });

      // Use OpenStreetMap Nominatim API for reverse geocoding (same as AddressModal)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1`,
        {
          headers: {
            "User-Agent": `LocationDetectionApp/${Platform.OS}`,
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

      if (address) {
        const city =
          address.city || address.town || address.village || "Unknown";
        const area =
          address.suburb || address.neighbourhood || address.quarter || "";
        const street = address.road || "";

        setDetectedCity(city);
        setDetectedAddress({
          city,
          area,
          street,
          latitude: lat,
          longitude: lng,
        });
      } else {
        setError("Could not determine city from location");
      }
    } catch (err) {
      console.error("Location detection error:", err);
      setError(err.message || "Failed to detect location");
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirm = async () => {
    if (detectedAddress) {
      try {
        setIsLoading(true);

        // Save address using addressAPI
        await addAddress({
          label: `${detectedAddress.city}, ${detectedAddress.area}`,
          city: detectedAddress.city,
          area: detectedAddress.area,
          street: detectedAddress.street,
          buildingNumber: "",
          floor: null,
          apartment: null,
          latitude: detectedAddress.latitude,
          longitude: detectedAddress.longitude,
          isPrimary: false,
        }).unwrap();

        // Call the callback with city and location
        onLocationDetected(detectedCity, detectedLocation);
        onClose();
      } catch (err) {
        console.error("Error saving address:", err);
        setError("Failed to save address");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const style = getStyle(theme);

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={style.overlay}>
        <View style={style.container}>
          <View style={style.header}>
            <MapPinIcon size={32} weight="duotone" color={theme.mainFixed} />
            <AppText style={style.title}>Detect Location</AppText>
          </View>

          {isLoading ? (
            <View style={style.loadingContainer}>
              <ActivityIndicator
                size="large"
                color={theme.mainFixed}
                style={{ marginBottom: 16 }}
              />
              <AppText style={style.loadingText}>
                Detecting your location...
              </AppText>
            </View>
          ) : error ? (
            <View style={style.errorContainer}>
              <XCircleIcon
                size={48}
                weight="duotone"
                color={theme.danger || "#FF4444"}
              />
              <AppText style={style.errorText}>{error}</AppText>
              <TouchableOpacity
                style={[style.button, style.retryButton]}
                onPress={detectLocation}
              >
                <AppText style={style.retryButtonText}>Try Again</AppText>
              </TouchableOpacity>
            </View>
          ) : detectedCity ? (
            <View style={style.successContainer}>
              <CheckCircleIcon
                size={48}
                weight="duotone"
                color={theme.mainFixed}
              />
              <AppText style={style.successLabel}>Detected City</AppText>
              <View style={style.cityBox}>
                <AppText style={style.cityText}>{detectedCity}</AppText>
              </View>
            </View>
          ) : null}

          <View style={style.buttonContainer}>
            <TouchableOpacity
              style={[style.button, style.cancelButton]}
              onPress={onClose}
            >
              <AppText style={style.cancelButtonText}>Cancel</AppText>
            </TouchableOpacity>
            {detectedCity && (
              <TouchableOpacity
                style={[style.button, style.confirmButton]}
                onPress={handleConfirm}
              >
                <AppText style={style.confirmButtonText}>Confirm</AppText>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const getStyle = (theme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    container: {
      width: "85%",
      backgroundColor: theme.bgMain,
      borderRadius: 16,
      padding: 24,
      gap: 20,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    title: {
      fontSize: 20,
      fontWeight: "700",
      color: theme.textMain,
    },
    loadingContainer: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 32,
    },
    loadingText: {
      fontSize: 14,
      color: theme.textSub,
      marginTop: 8,
    },
    errorContainer: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 24,
      gap: 12,
    },
    errorText: {
      fontSize: 14,
      color: theme.danger || "#FF4444",
      textAlign: "center",
      marginVertical: 8,
    },
    successContainer: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 24,
      gap: 16,
    },
    successLabel: {
      fontSize: 12,
      color: theme.textSub,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    cityBox: {
      width: "100%",
      borderWidth: 2,
      borderColor: theme.mainFixed,
      borderRadius: 12,
      padding: 16,
      alignItems: "center",
      backgroundColor: theme.bgThird,
    },
    cityText: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.mainFixed,
    },
    buttonContainer: {
      flexDirection: "row",
      gap: 12,
    },
    button: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    cancelButton: {
      backgroundColor: theme.bgThird,
      borderWidth: 1,
      borderColor: theme.textSub,
    },
    cancelButtonText: {
      color: theme.textSub,
      fontWeight: "600",
      fontSize: 14,
    },
    confirmButton: {
      backgroundColor: theme.mainFixed,
    },
    confirmButtonText: {
      color: theme.white,
      fontWeight: "600",
      fontSize: 14,
    },
    retryButton: {
      backgroundColor: theme.mainFixed,
      marginTop: 8,
    },
    retryButtonText: {
      color: theme.white,
      fontWeight: "600",
      fontSize: 14,
    },
  });

export default LocationDetectionModal;
