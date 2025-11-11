import { StyleSheet } from "react-native";

export const getCartListStyle = (theme) => {
  return StyleSheet.create({
    container: {
      width: "100%",
      marginHorizontal: "auto",
      backgroundColor: theme.bgThird,
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 16,
      marginVertical: 10,
      marginTop: 20,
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
      fontWeight: "700",
      color: theme.textMain,
    },
    counter: {
      fontSize: 14,
      color: theme.textSub,
    },
    list: {
      flexDirection: "row",
    },
    item: {},
    continueBtn: {
      alignSelf: "center",
      marginVertical: 20,
      flexDirection: "row",
      alignItems: "center",
      gap: 1,
    },
    continueTxt: {
      fontSize: 20,
      fontWeight: 500,
      color: theme.mainFixed,
    },
  });
};
