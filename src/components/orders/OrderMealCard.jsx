import { View, StyleSheet, Image } from "react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import { truncateText } from "../../../lib/helper/truncateText";
import TablyaIcon from "../../../assets/icon.png";

const OrderMealCard = ({ meal, price }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  if (!meal.menu_items) return;

  return (
    <View style={style.card}>
      <View style={style.itemDetails}>
        {meal.menu_items.menu_img ? (
          <Image
            style={style.cardImg}
            source={{ uri: meal.menu_items.menu_img }}
          />
        ) : (
          <Image style={style.cardImg} source={TablyaIcon} />
        )}
        <View style={style.cardInfo}>
          <AppText style={style.cardTitle}>
            {truncateText(meal.menu_items.title, 12)}
          </AppText>
          <AppText style={style.cardPrice}>Price: {price} LE</AppText>
        </View>
      </View>
      <AppText style={style.cardQuantity}>x{meal.quantity}</AppText>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    card: {
      backgroundColor: theme.bgFourth,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 16,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginVertical: 10,
    },
    itemDetails: {
      flexDirection: "row",
      alignItems: "center",
      gap: 20,
    },
    cardImg: {
      width: 55,
      height: 55,
      borderRadius: 14,
    },
    cardInfo: {
      gap: 5,
    },
    cardTitle: {
      fontWeight: 500,
      fontSize: 16,
      textTransform: "capitalize",
      color: theme.textMain,
      padding: 1,
    },
    cardPrice: {
      fontWeight: 400,
      fontSize: 12,
      color: theme.textSub,
      padding: 1,
    },
    cardQuantity: {
      fontWeight: 500,
      fontSize: 16,
      color: theme.textMain,
    },
  });
};

export default OrderMealCard;
