import { View, Text } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
// import Navbar from "../../../layouts/Navbar";
import Navbar from "../../../layouts/Navbar";

const MealScreen = () => {
  const theme = useSelector((state) => state.theme.colors);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <View>
        <Navbar />
        <Text>MealScreen</Text>
      </View>
    </SafeAreaView>
  );
};

export default MealScreen;
