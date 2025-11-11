import { View, Image } from "react-native";
import { useSelector } from "react-redux";
import { getMenuStyle } from "../../../assets/styles/customer/menuStyle";
import AppText from "../../shared/AppText";
import tablyaIcon from "../../../assets/icon.png";
import CartItemBtn from "../../shared/buttons/CartItemBtn";
import { truncateText } from "../../../lib/helper/truncateText";

const MenuItem = ({ item }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getMenuStyle(theme);

  return (
    <View key={item.id} style={style.itemCard}>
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
        <AppText style={style.itemPrice}>{item.price} LE</AppText>
      </View>
      <View style={{ alignSelf: "flex-end" }}>
        <CartItemBtn item={item} />
      </View>
    </View>
  );
};

export default MenuItem;
