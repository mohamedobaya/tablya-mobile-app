import { useDispatch, useSelector } from "react-redux";
import { StatusBar } from "expo-status-bar";
import {
  View,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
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
import ThemeButton from "../shared/ThemeButton";
import AppText from "../shared/AppText";
import { getFormStyle } from "../../assets/styles/formStyle";
import { registerSchema } from "../../lib/validation/registerValidation";
import { register } from "../../lib/redux/features/auth/registerSlice";
import { PATHS } from "../../router/paths";

const RegisterScreen = () => {
  // navigation
  const { navigate } = useNavigation();
  // dispatch
  const dispatch = useDispatch();
  // selectors
  const theme = useSelector((state) => state.theme.colors);
  const { loading, error } = useSelector((state) => state.register);
  const formStyle = getFormStyle(theme);

  // react hook form
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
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
            {/* <ThemeButton /> */}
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

            <FormInput
              name="location"
              control={control}
              error={errors.location}
              icon={MapPinIcon}
              label="Location"
              required={true}
              placeholder="Enter your location"
            />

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
      <StatusBar style="dark" />
    </SafeAreaView>
  );
};

export default RegisterScreen;
