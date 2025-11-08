import { StyleSheet, TouchableOpacity, View } from "react-native";

import {
  ArrowLeftIcon,
  CaretRightIcon,
  ChefHatIcon,
  HouseIcon,
} from "phosphor-react-native";
import AppText from "../AppText";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";

const BackChefBtn = () => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const { goBack } = useNavigation();

  return (
    <View style={style.container}>
      <TouchableOpacity style={style.btn} onPress={goBack}>
        <ArrowLeftIcon size={22} weight="bold" color={theme.textSub} />
        <View style={style.index}>
          <HouseIcon size={22} color={theme.textSub} />
          <AppText style={style.txt}>Home</AppText>
        </View>
        <CaretRightIcon weight="bold" color={theme.textSub} />
        <View style={style.index}>
          <ChefHatIcon color={theme.textSub} />
          <AppText style={style.txt}>Chef Profile</AppText>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default BackChefBtn;

const getStyle = (theme) => {
  return StyleSheet.create({
    container: {
      marginVertical: 20,
      marginHorizontal: 10,
    },
    btn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },
    index: {
      flexDirection: "row",
      alignItems: "center",
      gap: 2,
    },
    txt: {
      color: theme.textSub,
    },
  });
};
