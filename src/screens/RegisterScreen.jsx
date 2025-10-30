import { StatusBar } from "expo-status-bar";
import {
  View,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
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
import { useSelector } from "react-redux";
import ThemeButton from "../shared/ThemeButton";
const RegisterScreen = () => {
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const formStyle = getFormStyle(theme);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgThird }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <View style={formStyle.container}>
            <ThemeButton />
            <AppText style={formStyle.title}>Create Account</AppText>
            <AppText style={formStyle.subTitle}>Join us!</AppText>
            <FormInput
              icon={UserIcon}
              label="First Name"
              required={true}
              placeholder="Enter your first name"
            />
            <FormInput
              icon={UserIcon}
              label="Last Name"
              required={true}
              placeholder="Enter your last name"
            />
            <FormInput
              icon={EnvelopeSimpleIcon}
              label="Email"
              required={true}
              placeholder="Enter your last name"
            />
            <FormInput
              icon={PhoneIcon}
              label="Phone"
              required={true}
              placeholder="Enter your phone"
            />
            <FormInput
              icon={MapPinIcon}
              label="Location"
              required={true}
              placeholder="Enter your location"
            />
            <FormInput
              icon={LockSimpleIcon}
              label="Password"
              required={true}
              secureTextEntry={true}
              placeholder="Enter your password"
            />
            <FormInput
              icon={LockSimpleIcon}
              label="Confirm Password"
              required={true}
              secureTextEntry={true}
              placeholder="Confirm your password"
            />

            <TouchableOpacity style={formStyle.submitBtn} activeOpacity={0.8}>
              <AppText style={formStyle.submitText}>Create Account</AppText>
            </TouchableOpacity>

            <View style={formStyle.linkContainer}>
              <AppText style={formStyle.linkText}>
                Already have an account?{" "}
              </AppText>
              <TouchableOpacity onPress={() => navigate("Login")}>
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
