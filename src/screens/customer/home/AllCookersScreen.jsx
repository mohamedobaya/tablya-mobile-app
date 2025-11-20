import { View } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import { useGetAllCookersQuery } from "../../../../lib/redux/APIs/cookersAPI";
import { getHomeStyle } from "../../../../assets/styles/customer/homeStyle";
import CookerList from "../../../components/customer/CookerList";
import Loading from "../../../shared/Loading";
import BackChefBtn from "../../../shared/buttons/BackChefBtn";

const AllCookersScreen = () => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getHomeStyle(theme);
  const { data: cookers, isLoading, error } = useGetAllCookersQuery();

  if (isLoading) return <Loading visible={isLoading} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <BackChefBtn text="All Cookers" />
        <CookerList cookers={cookers} isSearchable={true} />
      </View>
    </SafeAreaView>
  );
};

export default AllCookersScreen;
