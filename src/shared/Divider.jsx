import { View, StyleSheet } from "react-native";
import { useSelector } from "react-redux";

const Divider = () => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  return <View style={style.divider} />;
};

const getStyle = (theme) => {
  return StyleSheet.create({
    divider: {
      marginVertical: 20,
      height: 1,
      width: "100%",
      backgroundColor: theme.textMain10a,
    },
  });
};

export default Divider;
