import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import {
  ArrowLeftIcon,
  CaretRightIcon,
  HeartIcon,
  HouseIcon,
  ScrollIcon,
  TestTubeIcon,
  TrendUpIcon,
} from "phosphor-react-native";
import AppText from "../AppText";
import { PATHS } from "../../../router/paths";

const CustomBackBtn = ({
  text = "Test Details",
  icon: Icon = TestTubeIcon,
}) => {
  const location = useSelector((state) => state.location);
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const { goBack } = useNavigation();

  return (
    <View style={style.container}>
      <TouchableOpacity style={style.btn} onPress={goBack}>
        <ArrowLeftIcon size={22} weight="bold" color={theme.textSub} />
        <View style={style.index}>
          {location.value === "Statistics" ? (
            <TrendUpIcon size={22} color={theme.textSub} />
          ) : location.value === "Favourites" ? (
            <HeartIcon size={22} color={theme.textSub} />
          ) : location.value === "Home" ? (
            <HouseIcon size={22} color={theme.textSub} />
          ) : (
            <ScrollIcon size={22} color={theme.textSub} />
          )}
          <AppText style={style.txt}> {location.value}</AppText>
        </View>
        <CaretRightIcon weight="bold" color={theme.textSub} />
        <View style={style.index}>
          <Icon color={theme.textSub} />
          <AppText style={style.txt}>{text}</AppText>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default CustomBackBtn;

const getStyle = (theme) => {
  return StyleSheet.create({
    container: {
      marginVertical: 20,
      marginHorizontal: 10,
    },
    btn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    index: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },
    txt: {
      color: theme.textSub,
    },
  });
};
