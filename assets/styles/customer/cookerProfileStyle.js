import { StyleSheet, Dimensions } from "react-native";

const { height: screenHeight } = Dimensions.get("window");

export const getCookerProfileStyle = (theme) => {
  return StyleSheet.create({
    container: {
      borderRadius: 16,
      paddingBottom: screenHeight * 0.1, // 10% of screen height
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
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
    },
    cookerImg: {
      width: 70,
      height: 70,
      backgroundColor: theme.bgMain,
      borderRadius: 35,
      borderWidth: 2,
      borderColor: theme.mainFixed,
    },
    infoContainer: {
      flex: 1,
      gap: 10,
    },
    cookerName: {
      color: theme.textMain,
      fontSize: 20,
      fontWeight: "600",
      textTransform: "capitalize",
    },
    subInfo: {
      marginVertical: 20,
      flexWrap: "wrap",
      flexDirection: "row",
      justifyContent: "space-between",
      padding: 10,
      gap: 10,
    },
    subItem: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },
    subTxt: {
      fontSize: 12,
      color: theme.textMain,
    },
    bio: {
      padding: 10,
      paddingTop: 0,
      fontSize: 12,
      color: theme.textSub,
    },
  });
};
