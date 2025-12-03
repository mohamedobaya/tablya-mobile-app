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
import { ChefHatIcon, MapPinAreaIcon, MapPinIcon } from "phosphor-react-native";
import { useGetAddressesQuery } from "../../../../lib/redux/APIs/addressAPI";

const HomeScreen = () => {
  const { navigate } = useNavigation();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.auth);

  useFocusEffect(
    useCallback(() => {
      dispatch(setLocation("Home"));
    }, [dispatch])
  );

  const theme = useSelector((state) => state.theme.colors);
  const style = getHomeStyle(theme);
  const { data: topCookers, isLoading, error } = useGetTopCookersQuery();
  const { data: address, isLoading: isFetchingAddress } =
    useGetAddressesQuery();
  if (isLoading || isFetchingAddress) return <Loading visible={isLoading} />;

  // console.log(address[0].city);

  const displayedCookers = topCookers.filter(
    (cooker) => cooker.city === address[0].city
  );
  // console.log(userData.user.user_metadata.city);

  // const displayedCookers = [];
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        {displayedCookers.length !== 0 && (
          <View style={style.headingContainer}>
            <AppText style={style.mainHeading}>Top Cookers</AppText>
            <TouchableOpacity
              style={style.subActionBtn}
              onPress={() => navigate(PATHS.ALL_COOKER_SCREEN)}
            >
              <AppText style={style.subActionTxt}>View All</AppText>
            </TouchableOpacity>
          </View>
        )}
        {displayedCookers.length === 0 && (
          <View
            style={{
              flex: 1,
              alignSelf: "center",
              alignItems: "center",
              justifyContent: "center",
              width: "70%",
              gap: 20,
            }}
          >
            <ChefHatIcon size={100} weight="duotone" color={theme.mainFixed} />
            <AppText
              style={{
                fontSize: 28,
                textAlign: "center",
                color: theme.textMain,
              }}
            >
              No Chefs in your Area{" "}
              <MapPinAreaIcon
                size={28}
                weight="duotone"
                color={theme.mainFixed}
              />
            </AppText>
          </View>
        )}
        <CookerList cookers={displayedCookers} />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
