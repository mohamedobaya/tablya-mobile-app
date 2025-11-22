import { StyleSheet } from "react-native";

export const getOrdersStyle = (theme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      width: "95%",
      marginHorizontal: "auto",
    },
    headingContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginVertical: 20,
      gap: 10,
    },
    mainHeading: {
      fontSize: 30,
      fontWeight: 700,
      color: theme.textMain,
    },
    subActionBtn: {},
    subActionTxt: {
      color: theme.mainFixed,
      fontSize: 18,
      fontWeight: 500,
    },
    card: {
      backgroundColor: theme.bgThird,
      marginVertical: 10,
      paddingVertical: 16,
      paddingHorizontal: 16,
      borderRadius: 16,
    },
    cardHeader: {
      marginBottom: 20,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    cardIdentifiers: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      //   paddingHorizontal: 4,
    },
    totalTxt: {
      paddingTop: 5,
      fontWeight: 500,
      fontSize: 15,
      color: theme.textSub,
    },
    totalValue: {
      fontWeight: 700,
      fontSize: 20,
      color: theme.textMain,
    },
    cardIdentifiersTxt: {
      color: theme.textSub,
      fontSize: 14,
    },
    actionGroup: {
      flexDirection: "row-reverse",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: 10,
    },
    actionBtn: {
      backgroundColor: theme.mainFixed,
      borderRadius: 16,
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderWidth: 2,
      borderColor: theme.mainFixed,
      alignItems: "center",
    },
    actionTxt: {
      color: theme.white,
      fontSize: 12,
      padding: 1,
      textTransform: "capitalize",
    },
    reportBtn: {
      backgroundColor: "transparent",
    },
    reportTxt: {
      color: theme.mainFixed,
    },
    reportSubmitBtn: {
      borderColor: "transparent",
      backgroundColor: "transparent",
      flexDirection: "row",
      gap: 5,
      alignItems: "center",
    },
    reportSubmitTxt: {
      color: theme.success,
    },
    cancelBtn: {
      borderWidth: 2,
      borderColor: theme.mainFixed,
      borderRadius: 16,
      paddingVertical: 16,
      alignItems: "center",
    },
    cancelTxt: {
      color: theme.mainFixed,
      fontWeight: 500,
      fontSize: 20,
      textTransform: "capitalize",
      padding: 1,
    },
  });
};
