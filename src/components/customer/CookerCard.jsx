import { View, Image, TouchableOpacity } from "react-native";
import { HeartIcon, StarIcon } from "phosphor-react-native";
import { useSelector } from "react-redux";
import { getCookerCardStyle } from "../../../assets/styles/customer/cookerCardStyle";
import AppText from "../../shared/AppText";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";
import LikeBtn from "../../shared/buttons/LikeBtn";
// import LikeBtn from "../../../shared/LikeBtn";

const CookerCard = ({ cooker }) => {
  const { navigate } = useNavigation();
  const [isFavourite, setFavourite] = useState(false);
  const theme = useSelector((state) => state.theme.colors);
  const style = getCookerCardStyle(theme);

  const handleMenuNavigation = () => {
    navigate(PATHS.COOKER_PROFILE_SCREEN, { cooker: cooker });
  };

  return (
    <View key={cooker.user_id} style={style.cookerCard}>
      <View style={style.cookerDetails}>
        <Image
          source={{ uri: cooker.users?.avatar_url }}
          style={style.cookerImg}
        />
        <View style={{ gap: 10 }}>
          <AppText style={style.cookerTitle}>{cooker.users?.name}</AppText>
          <View style={style.reviewContainer}>
            <StarIcon size={16} weight="fill" color={theme.warning} />
            <AppText style={style.reviewTxt}>
              {`${cooker.avg_rating}  (${cooker.total_reviews} Reviews)`}
            </AppText>
          </View>
          <TouchableOpacity
            style={style.cardBtn}
            onPress={handleMenuNavigation}
          >
            <AppText style={style.cardTxt}>View Menu</AppText>
          </TouchableOpacity>
        </View>
      </View>
      {/* TODO: add favorite functionality later */}
      <View style={{ alignSelf: "flex-end" }}>
        <LikeBtn />
      </View>
    </View>
  );
};

export default CookerCard;
