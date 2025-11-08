import { TouchableOpacity } from "react-native";
import { ShoppingCartSimpleIcon } from "phosphor-react-native";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../../router/paths";

const CartButton = () => {
  const { navigate } = useNavigation();
  return (
    <TouchableOpacity onPress={() => navigate(PATHS.CART_SCREEN)}>
      <ShoppingCartSimpleIcon size={30} weight="fill" color="white" />
    </TouchableOpacity>
  );
};

export default CartButton;
