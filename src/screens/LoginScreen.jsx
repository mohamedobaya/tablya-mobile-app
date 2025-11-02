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
import { useNavigation } from "@react-navigation/native";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { EnvelopeSimpleIcon, LockSimpleIcon } from "phosphor-react-native";
import FormInput from "../components/forms/FormInput";
import AppText from "../shared/AppText";
import { getFormStyle } from "../../assets/styles/formStyle";
import { useDispatch, useSelector } from "react-redux";
import ThemeButton from "../shared/ThemeButton";
import { PATHS } from "../../router/paths";
// import { loginUser } from "../../store/features/auth/loginSlice";
import { loginUser } from "../../lib/redux/features/auth/loginSlice";
// import { loginSchema } from "../../lib/validation/loginValidation";
import { loginSchema } from "../../lib/validation/loginValidation";

const LoginScreen = () => {
  // navigation
  const { navigate } = useNavigation();
  // dispatch
  const dispatch = useDispatch();
  // selectors
  const theme = useSelector((state) => state.theme.colors);
  const { loading, error } = useSelector((state) => state.auth);
  const formStyle = getFormStyle(theme);

  // react hook form
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      // Prepare login credentials
      const credentials = {
        email: data.email,
        password: data.password,
      };

      // Dispatch async thunk for login
      const resultAction = await dispatch(loginUser(credentials));
      const role = result.payload.user?.user_metadata?.role;
      // Check if login was successful
      if (loginUser.fulfilled.match(resultAction)) {
        if (role !== "customer") {
          // Alert.alert("Only customer are allowed on the application");
          return;
        }

        Alert.alert("Success", "Login successful!", [
          {
            text: "OK",
            onPress: () => {
              reset();
              // Navigate to main app (Home or wherever)
              navigate(PATHS.TEST);
            },
          },
        ]);
      } else {
        // Handle login error
        Alert.alert(
          "Login Failed",
          resultAction.payload || "Invalid email or password",
          [{ text: "OK" }]
        );
      }
    } catch (err) {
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
            <ThemeButton />
            <AppText style={formStyle.title}>Login</AppText>
            <AppText style={formStyle.subTitle}>
              Continue your homemade {"\n"}experience
            </AppText>

            {error && (
              <View
                style={{
                  marginBottom: 15,
                  padding: 10,
                  backgroundColor: "#fee",
                  borderRadius: 8,
                }}
              >
                <AppText style={{ color: "#c00", textAlign: "center" }}>
                  {error}
                </AppText>
              </View>
            )}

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
              name="password"
              control={control}
              error={errors.password}
              icon={LockSimpleIcon}
              label="Password"
              required={true}
              secureTextEntry={true}
              placeholder="Enter your password"
            />

            <TouchableOpacity
              style={formStyle.submitBtn}
              activeOpacity={0.8}
              onPress={handleSubmit(onSubmit)}
              disabled={loading}
            >
              <AppText style={formStyle.submitText}>
                {loading ? "Logging in..." : "Login"}
              </AppText>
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
