import { KeyboardAvoidingView, Platform, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScrollView } from "react-native";
import { useSelector } from "react-redux";
import Navbar from "../../../layouts/Navbar";
import CustomBackBtn from "../../../shared/buttons/CustomBackBtn";
import { LockKeyIcon } from "phosphor-react-native";
import AppText from "../../../shared/AppText";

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
          
          <View style={styles.placeholderContainer}>
            <View style={[styles.iconCircle, { backgroundColor: theme.accent + "20" }]}>
              <LockKeyIcon weight="duotone" size={64} color={theme.mainFixed}  />
            </View>
            <AppText style={[styles.placeholderTitle, { color: theme.textMain }]}>
              Change Password
            </AppText>
            <AppText style={[styles.placeholderText, { color: theme.textSub }]}>
              This feature is coming soon. You'll be able to update your password here.
            </AppText>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  placeholderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",

  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  placeholderText: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    maxWidth: 300,
  },
});

export default PasswordScreen;
