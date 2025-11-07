import { StyleSheet } from "react-native";

export const getHomeStyle = (theme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      width: "95%",
      marginHorizontal: "auto",
    },
    headingContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginVertical: 20,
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
    cookerCard: {
      paddingVertical: 16,
      paddingHorizontal: 16,
      marginVertical: 10,
      backgroundColor: theme.bgThird,
      borderRadius: 16,
      flexDirection: "row",
      justifyContent: "space-between",
    },
    cookerDetails: {
      backgroundColor: theme.bgThird,
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    cookerTitle: {
      fontSize: 20,
      fontWeight: 400,
      color: theme.textMain,
      textTransform: "capitalize",
    },
    cookerImg: {
      width: 80,
      height: 80,
      backgroundColor: theme.bgMain,
      borderRadius: 76,
      borderWidth: 2,
      borderColor: theme.mainFixed,
    },
    reviewContainer: {
      flexDirection: "row",
      gap: 10,
      alignItems: "center",
    },
    reviewTxt: {
      color: theme.textSub,
    },
    cardBtn: {
      borderRadius: 16,
      backgroundColor: theme.mainFixed,
      width: 91,
      paddingVertical: 12,
      justifyContent: "center",
      alignItems: "center",
    },
    cardTxt: {
      fontSize: 12,
      fontWeight: 400,
      color: theme.white,
    },
    favBtn: {
      borderRadius: 16,
      borderWidth: 1,
      padding: 8,
      borderColor: theme.textSub,
      backgroundColor: theme.bgThird,
      alignSelf: "flex-end",
    },
    favBtnActive: {
      borderColor: theme.bgSecond,
      backgroundColor: theme.bgSecond,
    },
  });
};
