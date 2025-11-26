import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { StatusBar } from "expo-status-bar";
import {
  View,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useForm } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  UserIcon,
  EnvelopeSimpleIcon,
  PhoneIcon,
  MapPinIcon,
  LockSimpleIcon,
} from "phosphor-react-native";
import FormInput from "../components/forms/FormInput";
import AppText from "../shared/AppText";
import { getFormStyle } from "../../assets/styles/formStyle";
import { registerSchema } from "../../lib/validation/registerValidation";
import { register } from "../../lib/redux/features/auth/registerSlice";
import { PATHS } from "../../router/paths";
// import AddressModal from "../components/profile/AddressModal";
import AddressModal from "../components/settings/AddressModal";

const RegisterScreen = () => {
  // navigation
  const { navigate } = useNavigation();
  // dispatch
  const dispatch = useDispatch();
  // selectors
  const theme = useSelector((state) => state.theme.colors);
  const { loading, error } = useSelector((state) => state.register);
  const formStyle = getFormStyle(theme);
  const styles = getStyles(theme);

  // Address modal state
  const [isAddressModalVisible, setIsAddressModalVisible] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);

  // react hook form
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      fname: "",
      lname: "",
      email: "",
      phone: "",
      location: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Handle address selection from modal
  const handleAddressConfirm = (addressData) => {
    // Format the address as a string for display
    const formattedAddress = `${addressData.street}, ${addressData.area}, ${addressData.city}`;

    // Update the form field
    setValue("location", formattedAddress, { shouldValidate: true });

    // Store the full address data
    setSelectedAddress(addressData);

    // Close the modal
    setIsAddressModalVisible(false);
  };

  const onSubmit = async (data) => {
    try {
      // Prepare registration data for Supabase
      const registrationData = {
        firstName: data.fname,
        lastName: data.lname,
        email: data.email,
        phone: data.phone,
        address: data.location,
        password: data.password,
        // Include additional address data if needed
        ...(selectedAddress && {
          addressDetails: {
            city: selectedAddress.city,
            area: selectedAddress.area,
            street: selectedAddress.street,
            buildingNumber: selectedAddress.buildingNumber,
            floor: selectedAddress.floor,
            apartment: selectedAddress.apartment,
            latitude: selectedAddress.latitude,
            longitude: selectedAddress.longitude,
          },
        }),
      };

      // Dispatch async thunk for registration
      const resultAction = await dispatch(register(registrationData));

      // Check if registration was successful
      if (register.fulfilled.match(resultAction)) {
        Alert.alert(
          "Success",
          "Registration successful! Please check your email to verify your account.",
          [
            {
              text: "OK",
              onPress: () => {
                reset();
                setSelectedAddress(null);
                navigate(PATHS.LOGIN_SCREEN);
              },
            },
          ]
        );
      } else {
        // Handle registration error
        Alert.alert(
          "Registration Failed",
          resultAction.payload || "An error occurred during registration",
          [{ text: "OK" }]
        );
      }
    } catch (err) {
      console.log(err);

      Alert.alert("Error", "An unexpected error occurred", [{ text: "OK" }]);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgThird }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={formStyle.container}>
            <AppText style={formStyle.title}>Create Account</AppText>
            <AppText style={formStyle.subTitle}>Join us!</AppText>

            <FormInput
              name="fname"
              control={control}
              error={errors.fname}
              icon={UserIcon}
              label="First Name"
              required={true}
              placeholder="Enter your first name"
            />

            <FormInput
              name="lname"
              control={control}
              error={errors.lname}
              icon={UserIcon}
              label="Last Name"
              required={true}
              placeholder="Enter your last name"
            />

            <FormInput
              name="email"
              control={control}
              error={errors.email}
              icon={EnvelopeSimpleIcon}
              label="Email"
              required={true}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <FormInput
              name="phone"
              control={control}
              error={errors.phone}
              icon={PhoneIcon}
              label="Phone"
              required={true}
              placeholder="Enter your phone"
              keyboardType="phone-pad"
            />

            {/* Address Section */}
            <View style={styles.addressContainer}>
              <View style={styles.labelContainer}>
                <AppText style={styles.label}>
                  Location <AppText style={styles.required}>*</AppText>
                </AppText>
              </View>

              <TouchableOpacity
                style={styles.addressButton}
                onPress={() => setIsAddressModalVisible(true)}
                activeOpacity={0.7}
              >
                <MapPinIcon
                  size={20}
                  color={theme.textSub}
                  weight="fill"
                  style={styles.addressIcon}
                />
                <AppText style={styles.addressButtonText}>
                  {selectedAddress ? "Change Address" : "Select Your Address"}
                </AppText>
              </TouchableOpacity>

              {selectedAddress && (
                <View style={styles.addressDisplay}>
                  <AppText style={styles.addressText}>
                    {selectedAddress.label && (
                      <AppText style={styles.addressLabel}>
                        {selectedAddress.label.charAt(0).toUpperCase() +
                          selectedAddress.label.slice(1)}
                        :{" "}
                      </AppText>
                    )}
                    {`${selectedAddress.street}, ${selectedAddress.area}, ${selectedAddress.city}`}
                  </AppText>
                  {selectedAddress.buildingNumber && (
                    <AppText style={styles.addressDetail}>
                      Building No. {selectedAddress.buildingNumber}
                      {selectedAddress.floor &&
                        `, Floor ${selectedAddress.floor}`}
                      {selectedAddress.apartment &&
                        `, Apt ${selectedAddress.apartment}`}
                    </AppText>
                  )}
                </View>
              )}
            </View>

            <FormInput
              name="password"
              control={control}
              error={errors.password}
              icon={LockSimpleIcon}
              label="Password"
              required={true}
              secureTextEntry={true}
              placeholder="Enter your password"
            />

            <FormInput
              name="confirmPassword"
              control={control}
              error={errors.confirmPassword}
              icon={LockSimpleIcon}
              label="Confirm Password"
              required={true}
              secureTextEntry={true}
              placeholder="Confirm your password"
            />

            <TouchableOpacity
              style={formStyle.submitBtn}
              activeOpacity={0.8}
              onPress={handleSubmit(onSubmit)}
              disabled={loading}
            >
              <AppText style={formStyle.submitText}>
                {loading ? "Creating Account..." : "Create Account"}
              </AppText>
            </TouchableOpacity>

            <View style={formStyle.linkContainer}>
              <AppText style={formStyle.linkText}>
                Already have an account?{" "}
              </AppText>
              <TouchableOpacity onPress={() => navigate(PATHS.LOGIN_SCREEN)}>
                <AppText style={formStyle.link}>Log In</AppText>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Address Modal */}
      <AddressModal
        visible={isAddressModalVisible}
        onClose={() => setIsAddressModalVisible(false)}
        title="Select Your Address"
        confirmText="Confirm"
        onConfirm={handleAddressConfirm}
        theme={theme}
      />

      <StatusBar style="dark" />
    </SafeAreaView>
  );
};

const getStyles = (theme) =>
  StyleSheet.create({
    addressContainer: {
      width: "90%",
      flex: 1,
      marginVertical: 16,
    },
    labelContainer: {
      marginBottom: 8,
    },
    label: {
      fontSize: 14,
      fontWeight: "500",
      color: theme.textMain,
    },
    required: {
      color: theme.error,
    },
    addressButton: {
      flexDirection: "row",
      borderWidth: 1,
      borderColor: theme.bgInput,
      paddingVertical: 14,
      width: "100%",
      height: 50,
      paddingHorizontal: 15,
      backgroundColor: theme.bgInput,
      borderRadius: 16,
    },
    addressIcon: {
      marginRight: 8,
    },
    addressButtonText: {
      fontSize: 14,

      color: theme.textSub,
    },
    addressDisplay: {
      marginTop: 12,
      padding: 12,
      backgroundColor: theme.bgFourth || theme.bgMain,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: theme.mainFixed,
    },
    addressLabel: {
      fontSize: 14,
      fontWeight: "600",
      color: theme.mainFixed,
      textTransform: "capitalize",
    },
    addressText: {
      fontSize: 14,
      color: theme.textMain,
      marginBottom: 4,
    },
    addressDetail: {
      fontSize: 12,
      color: theme.textSub,
    },
  });

export default RegisterScreen;
