import { View, Text, StyleSheet } from "react-native";
import AppText from "../../shared/AppText";
import { useSelector } from "react-redux";
import { Image } from "react-native";
import { StarIcon } from "phosphor-react-native";

const CookerPrepareCard = ({ cooker }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  return (
    <View>
      <AppText style={style.title}>Prepared by</AppText>
      <View style={style.card}>
        <Image
          source={{ uri: cooker.users?.avatar_url }}
          style={style.cookerImg}
        />
        <View style={style.cookerDetails}>
          <AppText style={style.cookerName}>
            {cooker.kitchen_name || cooker.users?.name}
          </AppText>
          <View style={style.cookerReview}>
            <StarIcon weight="fill" color={theme.warning} size={13} />
            <AppText
              style={style.reviewTxt}
            >{`${cooker.avg_rating} (${cooker.total_reviews} Reviews)`}</AppText>
          </View>
        </View>
      </View>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    title: {
      fontWeight: 600,
      fontSize: 18,
      color: theme.textMain,
    },
    card: {
      backgroundColor: theme.warning10a,
      marginVertical: 20,
      marginTop: 10,
      borderRadius: 16,
      flexDirection: "row",
      paddingVertical: 20,
      paddingHorizontal: 16,
      gap: 20,
      alignItems: "center",
    },
    cookerImg: {
      width: 60,
      height: 60,
      backgroundColor: theme.bgMain,
      borderRadius: 35,
      borderWidth: 2,
      borderColor: theme.mainFixed,
    },
    cookerName: {
      fontWeight: 400,
      fontSize: 16,
      textTransform: "capitalize",
      color: theme.textMain,
    },
    cookerDetails: {
      gap: 5,
    },
    cookerReview: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },
    reviewTxt: {
      color: theme.textSub,
      fontWeight: 400,
      fontSize: 13,
    },
  });
};

export default CookerPrepareCard;
