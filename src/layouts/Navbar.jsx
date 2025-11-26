import { View, Image, TouchableOpacity, Switch } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getNavStyle } from "../../assets/styles/navStyle";
import logo from "../../assets/images/logotitle.png";
// import CartButton from "../shared/CartButton";
// import MenuButton from "../shared/MenuButton";
import { PATHS } from "../../router/paths";
import CartButton from "../shared/buttons/CartButton";
import MenuButton from "../shared/buttons/MenuButton";
import { useGetUserProfileQuery } from "../../lib/redux/APIs/personalInfoSlice";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { navigate } = useNavigation();
  const { userData } = useSelector((state) => state.auth);
  const style = getNavStyle();
  const { data: user, isLoading, isError } = useGetUserProfileQuery();
  const role = userData.user.user_metadata.role;
  console.log(role);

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

        <MenuButton styleTheme={style} avatarURL={user?.avatar_url} />
      </View>
    </View>
  );
};

export default Navbar;
