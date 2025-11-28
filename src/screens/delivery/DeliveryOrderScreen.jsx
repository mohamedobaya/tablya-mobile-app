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

const DeliveryOrderScreen = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);
  const [filter, setFilter] = useState("out_for_delivery");

  useFocusEffect(
    useCallback(() => {
      dispatch(setLocation("Orders"));
    }, [dispatch])
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <View style={style.container}>
        <View style={style.headingContainer}>
          <AppText style={style.mainHeading}>Orders</AppText>
          <DeliveryOrderFilter filter={filter} setFilter={setFilter} />
        </View>
        <DeliveryOrderList filter={filter} />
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
