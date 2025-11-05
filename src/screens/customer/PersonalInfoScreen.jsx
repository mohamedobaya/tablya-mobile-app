import {
  View,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../layouts/Navbar";
import {
  ArrowLeftIcon,
  EnvelopeSimpleIcon,
  PhoneIcon,
} from "phosphor-react-native";
import AppText from "../../shared/AppText";
import { useNavigation } from "@react-navigation/native";
import FormInput from "../../components/forms/FormInput";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { registerSchema } from "../../../lib/validation/registerValidation";
import { UserIcon } from "phosphor-react-native";
import { useGetUserDataQuery } from "../../../lib/redux/APIs/authAPI";
import { useEffect } from "react";
import { getFormStyle } from "../../../assets/styles/formStyle";
import { getPersonalInfoStyle } from "../../../assets/styles/customer/personalInfoStyle";
import { personalInfoSchema } from "../../../lib/validation/personalInfoValidation";

const PersonalInfoScreen = () => {
  const navigation = useNavigation();
  const theme = useSelector((state) => state.theme.colors);

  // Getting user data with loading and error states
  const { data: user, isLoading, isError } = useGetUserDataQuery();
  const formStyle = getPersonalInfoStyle(theme);
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(personalInfoSchema),
    defaultValues: {
      fname: "",
      lname: "",
      email: "",
      phone: "",
      location: "",
    },
  });

  // Update form values when user data is loaded
  useEffect(() => {
    if (user) {
      const nameParts = user.name?.trim().split("  ") || ["", ""];
      // console.log(user.name, nameParts);

      reset({
        fname: nameParts[0] || "",
        lname: nameParts[1] || "",
        email: user.email || "",
        phone: user.phone || "",
        location: user.address || "",
      });
    }
  }, [user, reset]);

  const onSubmit = (data) => {
    console.log("Form submitted with data:", data);

    // TODO: Add your API call here to update user data

    Alert.alert(
      "Success",
      "Your personal information has been updated successfully!",
      [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const onError = (errors) => {
    console.log("Form validation errors:", errors);
    Alert.alert("Validation Error", "Please check all fields and try again.");
  };

  const handleDiscard = () => {
    Alert.alert(
      "Discard Changes",
      "Are you sure you want to discard all changes?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Discard",
          style: "destructive",
          onPress: () => {
            // Reset form to original values
            if (user) {
              const nameParts = user.name?.trim().split("  ") || ["", ""];
              // console.log(user.name, nameParts);

              reset({
                fname: nameParts[0] || "",
                lname: nameParts[1] || "",
                email: user.email || "",
                phone: user.phone || "",
                location: user.address || "",
              });
            }
            navigation.goBack();
          },
        },
      ]
    );
  };

  // Show loading state
  if (isLoading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
        <Navbar />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color={theme.mainFixed} />
        </View>
      </SafeAreaView>
    );
  }

  // Show error state
  if (isError || !user) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
        <Navbar />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <AppText style={{ color: theme.textMain }}>
            Failed to load user data
          </AppText>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{ marginTop: 20 }}
          >
            <AppText style={{ color: theme.mainFixed }}>Go Back</AppText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              flexDirection: "row",
              gap: 10,
              alignItems: "center",
              marginBottom: 20,
            }}
          >
            <ArrowLeftIcon size={24} weight="bold" color={theme.textMain} />
            <AppText
              style={{ fontSize: 24, color: theme.textMain, fontWeight: "700" }}
            >
              Personal Info
            </AppText>
          </TouchableOpacity>

          <View style={formStyle.container}>
            <FormInput
              name="fname"
              control={control}
              error={errors.fname}
              icon={UserIcon}
              label="First Name"
              showEditIcon={true}
              placeholder="Enter your first name"
            />
            <FormInput
              name="lname"
              control={control}
              error={errors.lname}
              icon={UserIcon}
              label="Last Name"
              showEditIcon={true}
              placeholder="Enter your last name"
            />
            <FormInput
              name="email"
              control={control}
              error={errors.email}
              icon={EnvelopeSimpleIcon}
              label="Email"
              showEditIcon={true}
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
              showEditIcon={true}
              placeholder="Enter your phone"
              keyboardType="phone-pad"
            />
            <TouchableOpacity
              style={formStyle.submitBtn}
              activeOpacity={0.8}
              onPress={handleSubmit(onSubmit)}
            >
              <AppText style={formStyle.submitText}>Save Changes</AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={formStyle.cancelBtn}
              activeOpacity={0.8}
              onPress={handleDiscard}
            >
              <AppText style={formStyle.cancelText}>Discard Changes</AppText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PersonalInfoScreen;
