import { View, Text, StyleSheet, Image } from "react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import Divider from "../../shared/Divider";
import { formatDate } from "../../../lib/helper/timeConvert";
import { StarIcon } from "phosphor-react-native";

const ReviewCard = ({ review }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  return (
    <View style={style.card}>
      <AppText style={style.comment}>{review.comment}</AppText>
      <Divider />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <ReviewAvatar user={review.customers.user} date={review.updated_at} />
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <StarIcon
            size={22}
            weight="fill"
            color={review.rating >= 1 ? theme.warning : theme.warning20a}
          />
          <StarIcon
            size={22}
            weight="fill"
            color={review.rating >= 2 ? theme.warning : theme.warning20a}
          />
          <StarIcon
            size={22}
            weight="fill"
            color={review.rating >= 3 ? theme.warning : theme.warning20a}
          />
          <StarIcon
            size={22}
            weight="fill"
            color={review.rating >= 4 ? theme.warning : theme.warning20a}
          />
          <StarIcon
            size={22}
            weight="fill"
            color={review.rating >= 5 ? theme.warning : theme.warning20a}
          />
        </View>
      </View>
    </View>
  );
};

const ReviewAvatar = ({ user, date }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  return (
    <View style={style.userCard}>
      {user.avatar_url ? (
        <Image style={style.avatar} source={{ uri: user.avatar_url }} />
      ) : (
        <View style={style.avatar}>
          <AppText style={style.avatarTxt}>{user.name[0]}</AppText>
        </View>
      )}
      <View style={{ gap: 2 }}>
        <AppText style={style.userName}>{user.name}</AppText>
        <AppText style={style.date}>{formatDate(date)}</AppText>
      </View>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    card: {
      //   width: "100%",
      backgroundColor: theme.bgFourth,
      borderRadius: 16,
      padding: 16,
      marginBottom: 10,
    },
    comment: {
      fontWeight: 300,
      color: theme.textMain,
      lineHeight: 25,
      fontSize: 14,
    },
    userCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },
    avatar: {
      width: 47,
      height: 47,
      borderRadius: 35,
      backgroundColor: theme.mainFixed10a,
      alignItems: "center",
      justifyContent: "center",
    },
    avatarTxt: {
      color: theme.mainFixed,
      textTransform: "capitalize",
      fontSize: 20,
      padding: 1,
    },
    userName: {
      fontWeight: 500,
      fontSize: 12,
      color: theme.textMain,
      textTransform: "capitalize",
      padding: 1,
    },
    date: {
      fontWeight: 400,
      fontSize: 10,
      color: theme.textSub,

      padding: 1,
    },
  });
};

export default ReviewCard;
