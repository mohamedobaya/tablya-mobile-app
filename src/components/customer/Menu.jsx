import { View, Text } from "react-native";
import { useSelector } from "react-redux";
import { getMenuStyle } from "../../../assets/styles/customer/menuStyle";

const Menu = ({ menu }) => {
  const theme = useSelector((state) => state.theme.colors);
  //   console.log(menu[0]);

  const style = getMenuStyle(theme);

  return (
    <View style={style.container}>
      <Text>Menu</Text>
    </View>
  );
};

export default Menu;
