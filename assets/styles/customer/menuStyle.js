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
      // marginBottom: 50,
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
    subTitle: {
      fontSize: 16,
      fontWeight: 500,
      color: theme.textSub,
    },
    itemCard: {
      flex: 1,
      backgroundColor: theme.bgFourth,
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 16,
      paddingHorizontal: 16,
      borderRadius: 16,
      marginVertical: 8,
      gap: 12,
    },
    itemImg: {
      width: 71,
      height: 71,
      borderRadius: 14,
    },
    itemDetails: {
      flex: 1,
      justifyContent: "space-between",
      maxWidth: "100%",
    },
    itemTitle: {
      fontSize: 18,
      fontWeight: 500,
      color: theme.textMain,
      marginBottom: 4,
      flexShrink: 1,
      textTransform: "capitalize",
      padding: 1,
    },
    itemDescription: {
      fontSize: 12,
      color: theme.textSub,
      lineHeight: 20,
      flexShrink: 1,
    },
    itemPrice: {
      fontSize: 14,
      fontWeight: 600,
      color: theme.mainFixed,
      marginTop: 4,
    },
    itemCartBtn: {
      backgroundColor: theme.mainFixed,
      borderRadius: 16,
      paddingVertical: 8,
      paddingHorizontal: 8,
    },
    cartGroup: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    quantityPlus: {
      backgroundColor: theme.mainFixed,
      borderColor: theme.mainFixed,
      borderRadius: 8,
      borderWidth: 1,
      padding: 2,
    },
    quantityMinus: {
      backgroundColor: "transparent",
      borderColor: theme.textSub,
      borderRadius: 8,
      borderWidth: 1,
      padding: 2,
    },
    quantityTxt: {
      color: theme.textMain,
    },
    itemTagBody: {
      backgroundColor: theme.warning20a,
      alignSelf: "flex-start", // makes the container only as wide as its content
      borderRadius: 16,
      paddingHorizontal: 6,
      paddingVertical: 2,
    },

    itemTag: {
      fontSize: 12,
      color: theme.warning,
      textTransform: "capitalize",
    },
  });
};
