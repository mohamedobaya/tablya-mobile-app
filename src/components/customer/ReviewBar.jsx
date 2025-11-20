import { StarIcon } from "phosphor-react-native";
import { StyleSheet, View } from "react-native";
import { Bar } from "react-native-progress";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";

const ReviewBar = ({ percentage, reviewsNumber, rating }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  return (
    <View style={style.container}>
      <View style={style.starBox}>
        <StarIcon size={24} color={theme.warning} weight="fill" />
        <AppText style={style.text}>{rating}</AppText>
      </View>
      <Bar
        progress={percentage}
        color={theme.mainFixed}
        borderWidth={0}
        backgroundColor={theme.textMain10a}
        height={6}
        // style={style.bar}
      />

      <AppText style={style.numberText}>{reviewsNumber}</AppText>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      marginVertical: 4,
    },
    starBox: {
      width: 50,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
    },
    bar: {
      flex: 1,
    },
    text: {
      fontWeight: 300,
      fontSize: 24,
      color: theme.textMain,
    },
    numberText: {
      fontWeight: 300,
      fontSize: 24,
      color: theme.textMain,
      //   width: 40,
      paddingLeft: 10,
      textAlign: "right",
    },
  });
};

export default ReviewBar;
