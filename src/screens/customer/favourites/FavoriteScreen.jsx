import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback } from "react";
import Navbar from "../../../layouts/Navbar";
import { getHomeStyle } from "../../../../assets/styles/customer/homeStyle";
import CookerList from "../../../components/customer/CookerList";
import Loading from "../../../shared/Loading";
import { useGetFavoriteCookersByCustomerIdQuery } from "../../../../lib/redux/APIs/favouritesAPI";
import AppText from "../../../shared/AppText";
import { HeartIcon } from "phosphor-react-native";
import { setLocation } from "../../../../lib/redux/features/locationSlice";
import { PATHS } from "../../../../router/paths";

const FavoriteScreen = () => {
  const { navigate } = useNavigation();
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      dispatch(setLocation("Favourites"));
    }, [dispatch])
  );

  const { id } = useSelector((state) => state.auth.userData.session.user);
  const theme = useSelector((state) => state.theme.colors);
  const style = getHomeStyle(theme);
  const likeStyle = getStyle(theme);

  const {
    data: favouriteCookers = [],
    isLoading,
    error,
  } = useGetFavoriteCookersByCustomerIdQuery(id);

  if (isLoading) return <Loading visible={isLoading} />;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <View style={style.headingContainer}>
          <AppText style={style.mainHeading}>My Favourites</AppText>
          {/* <TouchableOpacity style={style.subActionBtn}>
            <AppText
              style={style.subActionTxt}
              onPress={() => navigate(PATHS.ALL_COOKER_SCREEN)}
            >
              View All
            </AppText>
          </TouchableOpacity> */}
        </View>
        {favouriteCookers.length !== 0 ? (
          <CookerList cookers={favouriteCookers} />
        ) : (
          <View
            style={{
              flex: 1,
              alignItems: "center",
              gap: 20,
              marginVertical: 50,
            }}
          >
            <View>
              <HeartIcon size={60} weight={"fill"} color={theme.mainFixed} />
            </View>
            <AppText style={likeStyle.txt}>
              You have to start liking Cookers to see them here !
            </AppText>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    favBtn: {
      borderRadius: 16,
      borderWidth: 1,
      padding: 8,
      borderColor: theme.textSub,
      backgroundColor: theme.bgThird,
    },
    favBtnActive: {
      borderColor: theme.bgSecond,
      backgroundColor: theme.bgSecond,
    },
    txt: {
      textAlign: "center",
      width: "50%",
      color: theme.textSub,
      fontSize: 16,
    },
  });
};

export default FavoriteScreen;
