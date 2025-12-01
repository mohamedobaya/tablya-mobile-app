import { View, Image, TouchableOpacity, Switch } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getNavStyle } from "../../assets/styles/navStyle";
import logo from "../../assets/images/logotitle.png";
// import CartButton from "../shared/CartButton";
// import MenuButton from "../shared/MenuButton";
import { PATHS } from "../../router/paths";
import CartButton from "../shared/buttons/CartButton";
import MenuButton from "../shared/buttons/MenuButton";
import { useSelector } from "react-redux";
import DeliveryAvailableSwitch from "../components/delivery/DeliveryAvailableSwitch";
import AvailableBill from "../shared/AvailableBill";
import { useState } from "react";
const Navbar = () => {
  const [isAvalible, setIsAvailable] = useState(true);
  const { navigate } = useNavigation();
  const { userData } = useSelector((state) => state.auth);
  const style = getNavStyle();

  // Get all data from Redux userData (logged-in user)
  const role = userData?.user?.user_metadata?.role;
  const id = userData?.user?.id;
  const email = userData?.user?.email;
  const avatarURL = userData?.user?.user_metadata?.avatar_url;

  if (!userData) return null;

  return (
    <View style={style.container}>
      <TouchableOpacity
        style={style.logoContainer}
        onPress={() => {
          if (role === "delivery") navigate(PATHS.DELIVERY_MAIN_ROUTER);
          else navigate(PATHS.CUSTOMER_MAIN_ROUTER);
        }}
      >
        <Image source={logo} style={style.logo} />
      </TouchableOpacity>
      <View style={style.actions}>
        {role === "customer" && <CartButton />}
        {role === "delivery" && <DeliveryAvailableSwitch id={id} />}

        <MenuButton styleTheme={style} avatarURL={avatarURL} />
      </View>
    </View>
  );
};

export default Navbar;
