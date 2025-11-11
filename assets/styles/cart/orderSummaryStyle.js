import { StyleSheet } from "react-native";

export const getOrderSummaryStyle = (theme) => {
  return StyleSheet.create({
    container: {
      width: "100%",
      marginHorizontal: "auto",
      backgroundColor: theme.bgThird,
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 16,
      marginVertical: 10,
      // marginTop: 20,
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
    priceDetails: {
      marginVertical: 10,
      gap: 10,
    },
    priceElement: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    priceTitle: {
      fontWeight: 400,
      fontSize: 18,
      color: theme.textSub,
    },
    priceTitleTotal: {
      fontWeight: 600,
      fontSize: 20,
      color: theme.mainFixed,
    },
    priceValue: {
      fontWeight: 400,
      fontSize: 18,
      color: theme.textMain,
    },
    priceValueTotal: {
      fontWeight: 600,
      fontSize: 20,
      color: theme.mainFixed,
    },
    divider: {
      marginVertical: 20,
      height: 1,
      width: "100%",
      backgroundColor: theme.textMain10a,
    },
    deliveryCard: {
      backgroundColor: theme.mainFixed10a,
      borderRadius: 16,
      padding: 20,
    },
    deliveryTitle: {
      fontWeight: 500,
      fontSize: 18,
      color: theme.textMain,
      marginVertical: 10,
      marginBottom: 20,
    },
    deliveryInfo: {
      gap: 15,
    },
    deliveryItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    deliveryItemTxt: {
      fontSize: 16,
      fontWeight: 300,
      color: theme.textMain,
    },
  });
};
