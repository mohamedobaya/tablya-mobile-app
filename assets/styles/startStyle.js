import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const getStartStyle = (theme) => {
  const circleSize = width * 1.5; // 1.5x screen width

  return StyleSheet.create({
    background: {
      width: "100%",
      flex: 1,
      backgroundColor: theme.mainDynamic,
    },
    backgroundImage: {
      transform: [{ scale: 4 }],
    },
    gradient: {
      flex: 1,
      width: "100%",
    },
    halfCircle: {
      position: "absolute",
      bottom: -(circleSize / 2.1), // Half hidden below screen
      left: (width - circleSize * 1.15) / 2, // Centered horizontally
      width: circleSize * 1.15,
      height: circleSize,
      borderRadius: circleSize / 2,
      backgroundColor: theme.bgMain,
    },
    contentContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1, // Ensure content is above circle
    },
    heading: {
      color: theme.white,
      fontWeight: 700,
      fontSize: 60,
      textAlign: "center",
    },
    getStartedBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme.textMain,
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 8,
      marginVertical: 30,
      width: 180,
      height: 60,
      zIndex: 2, // Ensure button is above circle
    },
    getStartedText: {
      color: theme.bgMain,
      textAlign: "center",
      fontWeight: 400,
      fontSize: 20,
    },
    imageContainer: {
      position: "relative",
      width: 350,
      height: 238,
      marginTop: 20,
      zIndex: 2, // Ensure image is above circle
    },
    image: {
      width: "100%",
      height: "100%",
      resizeMode: "contain",
    },
    imageGradient: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      width: "100%",
      height: "100%",
    },
  });
};
