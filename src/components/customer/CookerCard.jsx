import { View, Image, TouchableOpacity } from "react-native";
import { HeartIcon, StarIcon } from "phosphor-react-native";
import { useSelector } from "react-redux";
import { getCookerCardStyle } from "../../../assets/styles/customer/cookerCardStyle";
import AppText from "../../shared/AppText";
import { useState } from "react";

const CookerCard = ({ cooker }) => {
  const [isFavourite, setFavourite] = useState(false);
  const theme = useSelector((state) => state.theme.colors);
  const style = getCookerCardStyle(theme);

  return (
    <View key={cooker.user_id} style={style.cookerCard}>
      <View style={style.cookerDetails}>
        <Image
          source={{ uri: cooker.users?.avatar_url }}
          style={style.cookerImg}
        />
        <View style={{ gap: 10 }}>
          <AppText style={style.cookerTitle}>{cooker.users?.name}</AppText>
          <TouchableOpacity style={style.reviewContainer}>
            <StarIcon size={16} weight="fill" color={theme.warning} />
            <AppText style={style.reviewTxt}>
              {`${cooker.avg_rating}  (${cooker.total_reviews} Reviews)`}
            </AppText>
          </TouchableOpacity>
          <TouchableOpacity style={style.cardBtn}>
            <AppText style={style.cardTxt}>View Menu</AppText>
          </TouchableOpacity>
        </View>
      </View>
      {/* TODO: add favorite functionality later */}
      <TouchableOpacity
        style={[style.favBtn, isFavourite && style.favBtnActive]}
        onPress={() => setFavourite(!isFavourite)}
      >
        <HeartIcon
          size={22}
          weight={isFavourite ? "fill" : "regular"}
          color={isFavourite ? theme.mainFixed : theme.textSub}
        />
      </TouchableOpacity>
    </View>
  );
};

export default CookerCard;
