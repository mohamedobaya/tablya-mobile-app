import { StyleSheet } from "react-native";

export const getMealDetailsStyle = (theme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      width: "95%",
      marginHorizontal: "auto",
    },
    card: {
      width: "95%",
      marginHorizontal: "auto",
      backgroundColor: theme.bgThird,
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 16,
      marginVertical: 10,
    },
    mealImg: {
      width: "100%",
      aspectRatio: 1,
      borderRadius: 14,
      alignSelf: "center",
    },
    mealTitle: {
      fontWeight: 600,
      fontSize: 24,
      color: theme.textMain,
      textTransform: "capitalize",
    },
    mealDescription: {
      fontWeight: 400,
      fontSize: 14,
      color: theme.textSub,
      marginVertical: 20,
    },
    mealPrice: {
      fontWeight: 700,
      fontSize: 28,
      color: theme.mainFixed,
    },
  });
};
