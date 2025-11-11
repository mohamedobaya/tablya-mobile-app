import { View, Image, TouchableOpacity } from "react-native";
import { StarIcon } from "phosphor-react-native";
import { useSelector } from "react-redux";
import { getCookerCardStyle } from "../../../assets/styles/customer/cookerCardStyle";
import AppText from "../../shared/AppText";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";
import LikeBtn from "../../shared/buttons/LikeBtn";
import { truncateText } from "../../../lib/helper/truncateText";
// import LikeBtn from "../../../shared/LikeBtn";

const CookerCard = ({ cooker }) => {
  const { navigate } = useNavigation();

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
          <AppText style={style.cookerTitle}>
            {truncateText(cooker.kitchen_name || cooker.users?.name, 17)}
          </AppText>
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
        <LikeBtn
          cookerID={cooker.user_id}
          cookerName={cooker.kitchen_name || cooker.users?.name}
        />
      </View>
    </View>
  );
};

export default CookerCard;
