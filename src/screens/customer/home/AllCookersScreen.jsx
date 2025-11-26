import { View } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import { useGetAllCookersQuery } from "../../../../lib/redux/APIs/cookersAPI";
import { getHomeStyle } from "../../../../assets/styles/customer/homeStyle";
import CookerList from "../../../components/customer/CookerList";
import Loading from "../../../shared/Loading";
import BackChefBtn from "../../../shared/buttons/BackChefBtn";
import { useGetUserProfileQuery } from "../../../../lib/redux/APIs/personalInfoSlice";

const AllCookersScreen = () => {
  const theme = useSelector((state) => state.theme.colors);
  const { userData } = useSelector((state) => state.auth);
  const style = getHomeStyle(theme);
  const { data: cookers, isLoading, error } = useGetAllCookersQuery();

  if (isLoading) return <Loading visible={isLoading} />;

  const displayedCookers = cookers.filter(
    (cooker) => cooker.city === userData.user.user_metadata.city
  );
  // console.log(cookers[0].city, userData.user.user_metadata.city);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <BackChefBtn text="All Cookers" />
        <CookerList cookers={displayedCookers} isSearchable={true} />
      </View>
    </SafeAreaView>
  );
};

export default AllCookersScreen;
