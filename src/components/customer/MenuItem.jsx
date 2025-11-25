import { View, Image, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { getMenuStyle } from "../../../assets/styles/customer/menuStyle";
import AppText from "../../shared/AppText";
import tablyaIcon from "../../../assets/icon.png";
import CartItemBtn from "../../shared/buttons/CartItemBtn";
import { truncateText } from "../../../lib/helper/truncateText";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";

const MenuItem = ({ item, isAvailable }) => {
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const style = getMenuStyle(theme);

  return (
    <TouchableOpacity
      key={item.id}
      style={style.itemCard}
      onPress={() => navigate(PATHS.MEAL_SCREEN, { meal: item })}
    >
      {item.menu_img ? (
        <Image style={style.itemImg} source={{ uri: item.menu_img }} />
      ) : (
        <Image style={style.itemImg} source={tablyaIcon} />
      )}
      <View style={style.itemDetails}>
        <AppText style={style.itemTitle} numberOfLines={1}>
          {truncateText(item.title, 35)}
        </AppText>
        <AppText style={style.itemDescription} numberOfLines={2}>
          {truncateText(item.description, 20)}
        </AppText>
        <AppText style={style.itemPrice}>{item.price_for_customer} LE</AppText>
      </View>
      <View style={{ alignSelf: "flex-end" }}>
        {isAvailable ? (
          <CartItemBtn item={item} />
        ) : (
          <AppText style={{ color: theme.mainFixed }}>closed</AppText>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default MenuItem;
