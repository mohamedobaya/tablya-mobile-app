import { StyleSheet, TouchableOpacity } from "react-native";
import { useCallback, useState } from "react";
import Navbar from "../../layouts/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { setLocation } from "../../../lib/redux/features/locationSlice";
import AppText from "../../shared/AppText";
import { View } from "react-native";
import DeliveryOrderList from "../../components/delivery/DeliveryOrderList";
import DeliveryOrderFilter from "../../components/delivery/DeliveryOrderFilter";
import { useGetDeliveryByUserIdQuery } from "../../../lib/redux/APIs/deliveryAPI";
import { WarningCircleIcon } from "phosphor-react-native";
import Loading from "../../shared/Loading";

const DeliveryOrderScreen = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.colors);
  useFocusEffect(
    useCallback(() => {
      dispatch(setLocation("Orders"));
    }, [dispatch])
  );
  const { userData } = useSelector((state) => state.auth);
  const style = getStyle(theme);
  const [filter, setFilter] = useState("out_for_delivery");
  const { data: deliveryData, isLoading } = useGetDeliveryByUserIdQuery(
    userData.user.id
  );

  if (isLoading) return <Loading visible={isLoading} />;
  // if (!isLoading) console.log(deliveryData);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <View style={style.headingContainer}>
          <AppText style={style.mainHeading}>Orders</AppText>
          {deliveryData.availability && (
            <DeliveryOrderFilter filter={filter} setFilter={setFilter} />
          )}
        </View>
        {deliveryData.availability && <DeliveryOrderList filter={filter} />}
        {!deliveryData.availability && (
          <View style={{ marginVertical: 20, alignItems: "center", gap: 10 }}>
            <WarningCircleIcon
              size={60}
              weight="duotone"
              color={theme.mainFixed}
            />
            <AppText style={{ color: theme.mainFixed, fontSize: 18 }}>
              Your offline !
            </AppText>
          </View>
        )}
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

export default DeliveryOrderScreen;
