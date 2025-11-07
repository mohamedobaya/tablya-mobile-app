import { View, Text } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";

const CartScreen = () => {
  const theme = useSelector((state) => state.theme.colors);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <View>
        <Navbar />
        <Text>CartScreen</Text>
      </View>
    </SafeAreaView>
  );
};

export default CartScreen;
