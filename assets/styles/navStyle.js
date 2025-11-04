import { StyleSheet } from "react-native";
import colors from "../themes/color";

export const getNavStyle = () => {
  const palette = colors.dark;
  return StyleSheet.create({
    container: {
      backgroundColor: palette.bgFixed,
      width: "95%",
      height: 60,
      marginHorizontal: "auto",
      paddingVertical: 8,
      paddingHorizontal: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      borderRadius: 16,
    },
    logoContainer: {
      width: "35%",
      aspectRatio: 16 / 9,
      resizeMode: "contain",
    },
    logo: {
      width: "100%",
      height: "100%",
      resizeMode: "contain",
    },
    actions: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    menuContainer: {
      position: "relative",
      zIndex: 1000,
    },
    menuButton: {
      padding: 10,
    },
    menuDropdown: {
      position: "absolute",
      top: 50,
      right: 0,
      backgroundColor: "white",
      borderRadius: 8,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
      minWidth: 180,
      overflow: "hidden",
    },
    menuItem: {
      flexDirection: "row",
      alignItems: "center",
      padding: 15,
    },
    menuIcon: {},
    menuText: {
      marginLeft: 12,
      fontSize: 16,
      color: "#333",
      fontWeight: "500",
    },
  });
};
