import { StyleSheet } from "react-native";

export const getMenuStyle = (theme) => {
  return StyleSheet.create({
    container: {
      width: "95%",
      marginHorizontal: "auto",
      backgroundColor: theme.bgThird,
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 16,
      marginVertical: 10,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginVertical: 10,
      paddingBottom: 16,
    },
    title: {
      fontSize: 24,
      fontWeight: 700,
      color: theme.textMain,
    },
    itemCard: {
      backgroundColor: theme.bgFourth,
      paddingVertical: 16,
      paddingHorizontal: 16,
      borderRadius: 16,
    },
  });
};
