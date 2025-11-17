import { useSelector } from "react-redux";
import { View } from "react-native";
import { ScrollIcon } from "phosphor-react-native";
import AppText from "../../shared/AppText";

const NoOrderMessage = ({ message = "no orders found !" }) => {
  const theme = useSelector((state) => state.theme.colors);

  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        gap: 20,
        marginVertical: 50,
      }}
    >
      <ScrollIcon size={60} weight="duotone" color={theme.mainFixed} />
      <AppText
        style={{
          flex: 1,
          padding: 1,
          textTransform: "capitalize",
          fontSize: 20,
          color: theme.textMain,
        }}
      >
        {message}
      </AppText>
    </View>
  );
};

export default NoOrderMessage;
