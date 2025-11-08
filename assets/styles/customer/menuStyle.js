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
  });
};
