import { TouchableOpacity } from "react-native";
import { SunIcon, MoonIcon } from "phosphor-react-native";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../../database/redux/features/themeSlice";

const ThemeButton = () => {
  const themeMode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <TouchableOpacity
      onPress={() => dispatch(toggleTheme())}
      style={{
        backgroundColor: "#2C1C1A",
        borderRadius: 16,
        paddingVertical: 8,
        paddingHorizontal: 8,
        width: 40,
        height: 40,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {themeMode === "dark" ? (
        <SunIcon size={26} weight="fill" color="white" />
      ) : (
        <MoonIcon size={26} weight="fill" color="white" />
      )}
    </TouchableOpacity>
  );
};

export default ThemeButton;
