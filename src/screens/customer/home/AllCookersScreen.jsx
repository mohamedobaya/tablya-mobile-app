import { View, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import Navbar from "../../../layouts/Navbar";
import {
  useGetAllCookersQuery,
  useGetTopCookersQuery,
} from "../../../../lib/redux/APIs/cookersAPI";
import AppText from "../../../shared/AppText";
import { getHomeStyle } from "../../../../assets/styles/customer/homeStyle";
import CookerList from "../../../components/customer/CookerList";
import Loading from "../../../shared/Loading";
import { setLocation } from "../../../../lib/redux/features/locationSlice";
import BackChefBtn from "../../../shared/buttons/BackChefBtn";
import AppInput from "../../../shared/AppInput";
import { MagnifyingGlassIcon } from "phosphor-react-native";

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
        {/* <View style={style.headingContainer}>
          <AppText style={style.mainHeading}>All Cookers</AppText>
          <TouchableOpacity style={style.subActionBtn}>
            <AppText style={style.subActionTxt}>View All</AppText>
          </TouchableOpacity>
        </View> */}

        <CookerList cookers={cookers} isSearchable={true} />
      </View>
    </SafeAreaView>
  );
};

export default AllCookersScreen;
