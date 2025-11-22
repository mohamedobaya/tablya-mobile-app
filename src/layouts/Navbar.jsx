import { View, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getNavStyle } from "../../assets/styles/navStyle";
import logo from "../../assets/images/logotitle.png";
// import CartButton from "../shared/CartButton";
// import MenuButton from "../shared/MenuButton";
import { PATHS } from "../../router/paths";
import CartButton from "../shared/buttons/CartButton";
import MenuButton from "../shared/buttons/MenuButton";
import { useGetUserProfileQuery } from "../../lib/redux/APIs/personalInfoSlice";

const Navbar = () => {
  const { navigate } = useNavigation();
  const style = getNavStyle();
  const { data: user, isLoading, isError } = useGetUserProfileQuery();

  console.log(user?.avatar_url);

  return (
    <View style={style.container}>
      <TouchableOpacity
        style={style.logoContainer}
        onPress={() => navigate(PATHS.CUSTOMER_MAIN_ROUTER)}
      >
        <Image source={logo} style={style.logo} />
      </TouchableOpacity>
      <View style={style.actions}>
        <CartButton />
        <MenuButton styleTheme={style} avatarURL={user?.avatar_url} />
      </View>
    </View>
  );
};

export default Navbar;
