import { View, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";

const TestScreen = () => {
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);

  return (
    <View>
      <Text>TestScreen</Text>
    </View>
  );
};

export default TestScreen;
