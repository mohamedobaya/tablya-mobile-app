import { Text } from "react-native";
import { useCallback } from "react";
import Navbar from "../../layouts/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect } from "@react-navigation/native";
import { setLocation } from "../../../lib/redux/features/locationSlice";
import DeliveryAvailableSwitch from "../../components/delivery/DeliveryAvailableSwitch";

const DeliveryOrderScreen = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.colors);
  useFocusEffect(
    useCallback(() => {
      dispatch(setLocation("Orders"));
    }, [dispatch])
  );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <Text>DeliveryOrderScreen</Text>
      <DeliveryAvailableSwitch />
    </SafeAreaView>
  );
};

export default DeliveryOrderScreen;
