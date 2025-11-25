import { ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import Navbar from "../../../layouts/Navbar";
import { useRoute } from "@react-navigation/native";
import { getCookerProfileStyle } from "../../../../assets/styles/customer/cookerProfileStyle";
import {
  useGetCookerByIDQuery,
  useGetMenuItemsByCookerIdQuery,
} from "../../../../lib/redux/APIs/cookersAPI";
import CookerProfileCard from "../../../components/customer/CookerProfileCard";
import BackChefBtn from "../../../shared/buttons/BackChefBtn";
import Menu from "../../../components/customer/Menu";
import CookerReview from "../../../components/customer/CookerReview";
import Loading from "../../../shared/Loading";

const CookerProfileScreen = () => {
  // styling
  const theme = useSelector((state) => state.theme.colors);
  const style = getCookerProfileStyle(theme);

  // params to get cooker data
  const { params } = useRoute();
  const { cooker: cookerData } = params;

  const { data: cooker, isLoading: isLoadingCooker } = useGetCookerByIDQuery(
    cookerData.user_id
  );

  // get chef's menu items
  const {
    data: menu,
    isLoading,
    error,
  } = useGetMenuItemsByCookerIdQuery(cookerData.user_id);
  // console.log(cooker);
  if (isLoading || isLoadingCooker) return <Loading visible={isLoading} />;
  // console.log(cooker.is_available);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <BackChefBtn />
      <View style={style.container}>
        <ScrollView>
          <CookerProfileCard cooker={cooker} />
          <Menu
            menu={menu}
            isLoading={isLoading}
            isAvailable={cooker.is_available}
          />
          {menu.length !== 0 && <CookerReview cooker={cooker} />}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CookerProfileScreen;
