import { View, TouchableOpacity } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback } from "react";
import Navbar from "../../../layouts/Navbar";
import { useGetTopCookersQuery } from "../../../../lib/redux/APIs/cookersAPI";
import AppText from "../../../shared/AppText";
import { getHomeStyle } from "../../../../assets/styles/customer/homeStyle";
import CookerList from "../../../components/customer/CookerList";
import Loading from "../../../shared/Loading";
import { setLocation } from "../../../../lib/redux/features/locationSlice";
import { PATHS } from "../../../../router/paths";

const HomeScreen = () => {
  const { navigate } = useNavigation();
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      dispatch(setLocation("Home"));
    }, [dispatch])
  );

  const theme = useSelector((state) => state.theme.colors);
  const style = getHomeStyle(theme);
  const { data: topCookers, isLoading, error } = useGetTopCookersQuery();

  if (isLoading) return <Loading visible={isLoading} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <View style={style.headingContainer}>
          <AppText style={style.mainHeading}>Top Cookers</AppText>
          <TouchableOpacity
            style={style.subActionBtn}
            onPress={() => navigate(PATHS.ALL_COOKER_SCREEN)}
          >
            <AppText style={style.subActionTxt}>View All</AppText>
          </TouchableOpacity>
        </View>
        <CookerList cookers={topCookers} />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
