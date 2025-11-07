import { View, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import { useGetTopCookersQuery } from "../../../../lib/redux/APIs/cookersAPI";
import AppText from "../../../shared/AppText";
import { getHomeStyle } from "../../../../assets/styles/customer/homeStyle";
import CookerList from "../../../components/customer/CookerList";

const HomeScreen = () => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getHomeStyle(theme);
  // const { data: cookers, isLoading, error } = useGetAllCookersQuery();
  const { data: topCookers, isLoading, error } = useGetTopCookersQuery();

  if (!isLoading) console.log(topCookers[1]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <View style={style.headingContainer}>
          <AppText style={style.mainHeading}>Top Cookers</AppText>
          <TouchableOpacity>
            <AppText style={style.subActionTxt}>View All Cookers</AppText>
          </TouchableOpacity>
        </View>
        {!isLoading && <CookerList cookers={topCookers} />}
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
