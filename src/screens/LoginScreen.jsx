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
import { EnvelopeSimpleIcon, LockSimpleIcon } from "phosphor-react-native";
import FormInput from "../components/forms/FormInput";
import AppText from "../shared/AppText";
import { getFormStyle } from "../../assets/styles/formStyle";
import { useSelector } from "react-redux";
import ThemeButton from "../shared/ThemeButton";
import { PATHS } from "../../router/paths";

const LoginScreen = () => {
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
            <AppText style={formStyle.title}>Login</AppText>
            <AppText style={formStyle.subTitle}>
              Continue your homemade {"\n"}experince
            </AppText>

            <FormInput
              icon={EnvelopeSimpleIcon}
              label="Email"
              required={true}
              placeholder="Enter your last name"
            />
            <FormInput
              icon={LockSimpleIcon}
              label="Password"
              required={true}
              secureTextEntry={true}
              placeholder="Enter your password"
            />

            <TouchableOpacity style={formStyle.submitBtn} activeOpacity={0.8}>
              <AppText style={formStyle.submitText}>Login</AppText>
            </TouchableOpacity>

            <View style={formStyle.linkContainer}>
              <AppText style={formStyle.linkText}>
                Don't have an account?{" "}
              </AppText>
              <TouchableOpacity onPress={() => navigate(PATHS.REGISTER)}>
                <AppText style={formStyle.link}>Register here</AppText>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <StatusBar style="dark" />
    </SafeAreaView>
  );
};

export default LoginScreen;
