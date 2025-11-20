import { KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import { useSelector } from "react-redux";
import Navbar from "../../../layouts/Navbar";
import CustomBackBtn from "../../../shared/buttons/CustomBackBtn";
import { LockKeyIcon } from "phosphor-react-native";

const PasswordScreen = () => {
  const theme = useSelector((state) => state.theme.colors);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <CustomBackBtn text="Password" icon={LockKeyIcon} />
          {/* TODO: write body here */}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default PasswordScreen;
