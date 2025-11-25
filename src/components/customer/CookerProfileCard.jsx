import { View, Image } from "react-native";
import { useSelector } from "react-redux";
import { getCookerProfileStyle } from "../../../assets/styles/customer/cookerProfileStyle";
import AppText from "../../shared/AppText";
import AvailableBill from "../../shared/AvailableBill";
import LikeBtn from "../../shared/buttons/LikeBtn";
import {
  AtIcon,
  ClockIcon,
  CookingPotIcon,
  PhoneIcon,
  StarIcon,
} from "phosphor-react-native";
import { convertTo12Hour } from "../../../lib/helper/timeConvert";
import { truncateText } from "../../../lib/helper/truncateText";

const CookerProfileCard = ({ cooker }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getCookerProfileStyle(theme);

  return (
    <View style={style.card}>
      <View style={style.cookerProfile}>
        <View style={style.header}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            <Image
              source={{ uri: cooker.users?.avatar_url }}
              style={style.cookerImg}
            />
            <View style={{ gap: 10 }}>
              <AppText style={style.cookerName}>
                {truncateText(cooker.kitchen_name || cooker.users?.name, 15)}
              </AppText>
              <AvailableBill isAvailable={cooker.is_available} />
            </View>
          </View>
          <View style={{ alignSelf: "flex-start" }}>
            <LikeBtn
              cookerID={cooker.user_id}
              cookerName={cooker.kitchen_name || cooker.users?.name}
            />
          </View>
        </View>
      </View>
      <View style={style.subInfo}>
        <View style={style.subItem}>
          <StarIcon size={16} weight="fill" color={theme.warning} />
          <AppText style={style.subTxt}>
            {`${cooker.avg_rating} (${cooker.total_reviews} Reviews)`}
          </AppText>
        </View>
        <View style={style.subItem}>
          <CookingPotIcon size={16} weight="fill" color={theme.mainFixed} />
          <AppText style={style.subTxt}> {`${cooker.specialty}`}</AppText>
        </View>
        {/* <View style={style.subItem}>
          <AtIcon size={16} weight="fill" color={theme.mainFixed} />
          <AppText style={style.subTxt}>{`${cooker.users?.email}`}</AppText>
        </View> */}
        <View style={style.subItem}>
          <ClockIcon size={16} weight="fill" color={theme.mainFixed} />
          <AppText style={style.subTxt}>
            {`${convertTo12Hour(cooker.start_time)} - ${convertTo12Hour(
              cooker.end_time
            )}`}
          </AppText>
        </View>
      </View>
      {/* TODO: Cooker Bio to be added later */}
      {!!cooker.bio && <AppText style={style.bio}>{cooker.bio}</AppText>}
    </View>
  );
};

export default CookerProfileCard;
