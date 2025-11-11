import { ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";
import Navbar from "../../../layouts/Navbar";
import { useRoute } from "@react-navigation/native";
import { getCookerProfileStyle } from "../../../../assets/styles/customer/cookerProfileStyle";
import { useGetMenuItemsByCookerIdQuery } from "../../../../lib/redux/APIs/cookersAPI";
import CookerProfileCard from "../../../components/customer/CookerProfileCard";
import BackChefBtn from "../../../shared/buttons/BackChefBtn";
import Menu from "../../../components/customer/Menu";

const CookerProfileScreen = () => {
  // styling
  const theme = useSelector((state) => state.theme.colors);
  const style = getCookerProfileStyle(theme);

  // params to get cooker data
  const { params } = useRoute();
  const { cooker } = params;

  // get chef's menu items
  const {
    data: menu,
    isLoading,
    error,
  } = useGetMenuItemsByCookerIdQuery(cooker.user_id);
  // console.log(cooker);
  //   if (!isLoading) console.log(menu[0]);
  // console.log(menu);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <BackChefBtn />
      <View style={style.container}>
        <ScrollView>
          <CookerProfileCard cooker={cooker} />
          <Menu menu={menu} isLoading={isLoading} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default CookerProfileScreen;
