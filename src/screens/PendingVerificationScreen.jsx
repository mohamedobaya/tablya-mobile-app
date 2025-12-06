import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import ThemeButton from "../shared/buttons/ThemeButton";
import { WarningIcon } from "phosphor-react-native";
import AppText from "../shared/AppText";
import { logoutUser } from "../../lib/redux/features/auth/loginSlice";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../router/paths";

const PendingVerificationScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const { userData } = useSelector((state) => state.auth);
  const style = getStyle(theme);

  // Safely access user email with null checks
  const userEmail = userData?.user?.email || "your email";

  console.log("User email:", userEmail);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: theme.bgMain,
        padding: 20,
      }}
    >
      {/* <ThemeButton /> */}
      <View style={style.card}>
        <WarningIcon size={100} weight="duotone" color={theme.mainFixed} />
        <AppText style={style.title}>Account Temporarily Suspended!</AppText>
        <AppText style={style.message}>
          Your account is currently under verification. Please check your email{" "}
          <AppText style={style.email}>{userEmail}</AppText> for further
          instructions. We appreciate your patience during this process.
        </AppText>
        <AppText style={style.message}>
          If you have any questions, feel free to contact our support team.{" "}
          <AppText style={style.email}>tablya.co@gmail.com</AppText>
        </AppText>
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: theme.mainFixed,
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 8,
          }}
          onPress={async () => {
            await dispatch(logoutUser());
            navigation.navigate(PATHS.MAIN_ROUTER);
          }}
        >
          <AppText style={{ color: theme.white, fontWeight: "bold" }}>
            Log out
          </AppText>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    card: {
      width: "100%",
      backgroundColor: theme.bgThird,
      borderRadius: 16,
      padding: 20,
      alignItems: "center",
      gap: 20,
    },
    title: {
      fontSize: 24,
      fontWeight: "bold",
      color: theme.textMain,
      textAlign: "center",
    },
    message: {
      fontSize: 12,
      color: theme.textSub,
      textAlign: "center",
    },
    email: {
      fontWeight: "bold",
      color: theme.mainFixed,
    },
  });
};

export default PendingVerificationScreen;
