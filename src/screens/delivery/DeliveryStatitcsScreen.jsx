import { StyleSheet, View } from "react-native";
import { useCallback } from "react";
import Navbar from "../../layouts/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { setLocation } from "../../../lib/redux/features/locationSlice";
import { useGetDeliveryStatsQuery } from "../../../lib/redux/APIs/deliveryOrderAPI";
import Loading from "../../shared/Loading";
import AppText from "../../shared/AppText";
import StatisticsCard from "../../components/delivery/StatisticsCard";
import { MoneyWavyIcon, PackageIcon, TruckIcon } from "phosphor-react-native";

const DeliveryStatitcsScreen = () => {
  const dispatch = useDispatch();
  useFocusEffect(
    useCallback(() => {
      dispatch(setLocation("Statistics"));
    }, [dispatch])
  );

  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const { userData } = useSelector((state) => state.auth);
  const id = userData.user.id;
  const { data: deliveryStatsData, isLoading } = useGetDeliveryStatsQuery(id);

  if (isLoading) return <Loading visible={isLoading} />;

  const { activeDeliveries, completedToday, earningsToday } = deliveryStatsData;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <View style={style.headingContainer}>
          <AppText style={style.mainHeading}>statistics</AppText>
        </View>
        <StatisticsCard
          title="active Deliveries"
          accentColor={theme.warning}
          badgeColor={theme.warning10a}
          value={activeDeliveries}
          icon={TruckIcon}
        />
        <StatisticsCard
          title="deliveried today"
          accentColor={theme.success}
          badgeColor={theme.success10a}
          value={completedToday}
          icon={PackageIcon}
        />
        <StatisticsCard
          title="earnings Today"
          accentColor={theme.info}
          badgeColor={theme.info10a}
          value={`${earningsToday} LE`}
          icon={MoneyWavyIcon}
        />
      </View>
    </SafeAreaView>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      width: "95%",
      marginHorizontal: "auto",
    },
    headingContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginVertical: 20,
    },
    mainHeading: {
      fontSize: 30,
      fontWeight: 700,
      color: theme.textMain,
      textTransform: "capitalize",
      padding: 1,
    },
  });
};

export default DeliveryStatitcsScreen;
