import { View, Image, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { TrashIcon } from "phosphor-react-native";
import tablyaIcon from "../../../assets/icon.png";
import { getMenuStyle } from "../../../assets/styles/customer/menuStyle";
import AppText from "../../shared/AppText";
import { truncateText } from "../../../lib/helper/truncateText";
import { useGetCookerByIDQuery } from "../../../lib/redux/APIs/cookersAPI";
import Loading from "../../shared/Loading";
import CartItemBtn from "../../shared/buttons/CartItemBtn";
import { removeFromCart } from "../../../lib/redux/features/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.colors);
  const style = getMenuStyle(theme);
  const {
    data: cooker,
    isLoading,
    error,
  } = useGetCookerByIDQuery(item.cooker_id);
  //   if (!isLoading) console.log(cooker.users?.name);
  if (isLoading) return <Loading visible={isLoading} />;
  return (
    <View key={item.id} style={style.itemCard}>
      {item.menu_img ? (
        <Image style={style.itemImg} source={{ uri: item.menu_img }} />
      ) : (
        <Image style={style.itemImg} source={tablyaIcon} />
      )}
      <View style={style.itemDetails}>
        <AppText style={style.itemTitle} numberOfLines={1}>
          {truncateText(item.title, 40)}
        </AppText>
        <View style={style.itemTagBody}>
          <AppText style={style.itemTag} numberOfLines={1}>
            {cooker.kitchen_name || cooker.users?.name}
          </AppText>
        </View>
        <AppText style={style.itemDescription} numberOfLines={2}>
          {truncateText(item.description, 20)}
        </AppText>
        <AppText style={style.itemPrice}>{item.price_for_customer} LE</AppText>
      </View>
      <View style={{ height: "100%", justifyContent: "space-between" }}>
        <TouchableOpacity
          style={{ alignSelf: "flex-end", opacity: 0.9 }}
          onPress={() => dispatch(removeFromCart(item.id))}
        >
          <TrashIcon weight="fill" color={theme.error} />
        </TouchableOpacity>
        <CartItemBtn item={item} />
      </View>
    </View>
  );
};

export default CartItem;
