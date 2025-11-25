import { View, Image } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import { getMealDetailsStyle } from "../../../../assets/styles/customer/mealDetailsStyle";
import BackMealBtn from "../../../shared/buttons/BackMealBtn";
import tablyaIcon from "../../../../assets/icon.png";
import { useRoute } from "@react-navigation/native";
import { ScrollView } from "react-native";
import AppText from "../../../shared/AppText";
import Divider from "../../../shared/Divider";
import MealCart from "../../../components/customer/MealCart";
import { useGetCookerByIDQuery } from "../../../../lib/redux/APIs/cookersAPI";
import Loading from "../../../shared/Loading";
import { XIcon } from "phosphor-react-native";

const MealScreen = () => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getMealDetailsStyle(theme);
  const { params } = useRoute();
  const { meal } = params;

  const {
    data: cooker,
    isLoading,
    error,
  } = useGetCookerByIDQuery(meal.cooker_id);

  if (isLoading) return <Loading visible={isLoading} />;
  console.log(cooker.is_available);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <BackMealBtn />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      >
        <View style={style.card}>
          {meal.menu_img ? (
            <Image style={style.mealImg} source={{ uri: meal.menu_img }} />
          ) : (
            <Image
              style={style.mealImg}
              source={tablyaIcon}
              resizeMode="cover"
            />
          )}
        </View>
        <View style={style.card}>
          <AppText style={style.mealTitle}>{meal.title}</AppText>
          <AppText style={style.mealDescription}>{meal.description}</AppText>
          <AppText style={style.mealPrice}>
            {meal.price_for_customer} LE
          </AppText>
          <Divider />
          {cooker.is_available ? (
            <MealCart meal={meal} cooker={cooker} />
          ) : (
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 5 }}
            >
              <XIcon weight="bold" color={theme.mainFixed} size={22} />
              <AppText
                style={{
                  color: theme.mainFixed,
                  fontSize: 16,
                  textTransform: "capitalize",
                  padding: 1,
                }}
              >
                chef is unavailable
              </AppText>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MealScreen;
