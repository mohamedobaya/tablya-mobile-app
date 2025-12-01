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
import { PATHS } from "../../router/paths";
import {
  loginUser,
  clearPreviousUserData,
} from "../../lib/redux/features/auth/loginSlice";
import { loginSchema } from "../../lib/validation/loginValidation";
import Loading from "../shared/Loading";
import { showToast } from "../shared/feedback/toasters";

const LoginScreen = () => {
  // navigation
  const navigation = useNavigation();
  // dispatch
  const dispatch = useDispatch();
  // selectors
  const theme = useSelector((state) => state.theme.colors);
  const { loading, error, userData } = useSelector((state) => state.auth);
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
      // Clear any previous user data before logging in
      dispatch(clearPreviousUserData());

      // Prepare login credentials
      const credentials = {
        email: data.email,
        password: data.password,
      };

      // console.log("Attempting login with:", credentials);
      // Dispatch async thunk for login
      const resultAction = await dispatch(loginUser(credentials));
      // console.log("Login result:", resultAction);

      if (resultAction.error) {
        console.log("Login error:", resultAction.error);
        // Alert.alert(
        //   "Login Failed",
        //   resultAction.error.message || "Invalid email or password",
        //   [{ text: "OK" }]
        // );
        showToast("Login Failed", "Invalid email or password");
        return;
      }

      const role = resultAction.payload?.user?.user_metadata?.role;
      // console.log("User role:", role);

      // Check if login was successful
      if (loginUser.fulfilled.match(resultAction)) {
        if (role !== "customer" && role !== "delivery") {
          Alert.alert(
            "Access Denied",
            "Only customers and delivery personnel are allowed on the application"
          );
          return;
        }

        // Determine target route based on role
        const targetRoute =
          role === "delivery"
            ? PATHS.DELIVERY_HOME_ROUTER
            : PATHS.CUSTOMER_HOME_ROUTER;

        reset();
        // Navigate based on role - the Router component will handle it automatically
        navigation.navigate(targetRoute);
      } else {
        // Handle login error
        // Alert.alert(
        //   "Login Failed",
        //   resultAction.payload || "Invalid email or password",
        //   [{ text: "OK" }]
        // );
        showToast("Login Failed", "Invalid email or password");
      }
    } catch (err) {
      console.log("Login error:", err);
      // Alert.alert("Error", "An unexpected error occurred", [{ text: "OK" }]);
      showToast("Error", "An unexpected error occurred");
    }
  };

  // if (loading) return <Loading visible={loading} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgThird }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          {loading && <Loading visible={loading} />}
          <View style={formStyle.container}>
            {/* <ThemeButton /> */}
            <AppText style={formStyle.title}>Login</AppText>
            <AppText style={formStyle.subTitle}>
              Continue your homemade {"\n"}experience
            </AppText>

            {/* {error && (
              <View
                style={{
                  marginBottom: 15,
                  padding: 10,
                  backgroundColor: "#fee",
                  borderRadius: 8,
                }}
              >
                <AppText
                  style={{ color: theme.mainFixed, textAlign: "center" }}
                >
                  {error}
                </AppText>
              </View>
            )} */}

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
              <TouchableOpacity
                onPress={() => navigation.navigate(PATHS.REGISTER_SCREEN)}
              >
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
