import { Text } from "react-native";

const AppText = ({ style, children, ...props }) => {
  return (
    <Text style={[{ fontFamily: "Alexandria" }, style]} {...props}>
      {children}
    </Text>
  );
};

export default AppText;
