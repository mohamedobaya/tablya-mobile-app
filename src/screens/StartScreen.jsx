import { View, ImageBackground, TouchableOpacity, Image } from "react-native";
import { useSelector } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { getStartStyle } from "../../assets/styles/startStyle";
import ThemeButton from "../shared/ThemeButton";
import AppText from "../shared/AppText";
import { CaretDoubleRightIcon } from "phosphor-react-native";
import { useNavigation } from "@react-navigation/native";
import { PATHS } from "../../router/paths";
const backgroundImage = require("../../assets/images/Pattern.png");
const startImage = require("../../assets/images/tablya.png");

const StartScreen = () => {
  const { navigate } = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const styles = getStartStyle(theme);

  return (
    <ImageBackground
      source={backgroundImage}
      resizeMode="cover"
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <LinearGradient
        colors={[theme.bgMain0a, theme.bgMain]}
        style={styles.gradient}
      >
        {/* Half circle at the bottom */}
        <View style={styles.halfCircle} />

        <SafeAreaView style={{ flex: 1 }}>
          {/* <ThemeButton /> */}
          <View style={styles.contentContainer}>
            <AppText style={styles.heading}>Come Eat, Feel Home</AppText>
            <TouchableOpacity
              style={styles.getStartedBtn}
              activeOpacity={0.8}
              onPress={() => navigate(PATHS.LOGIN_SCREEN)}
            >
              <AppText style={styles.getStartedText}>Get Started </AppText>
              <CaretDoubleRightIcon
                size={20}
                weight="bold"
                color={theme.bgMain}
              />
            </TouchableOpacity>
            <View style={styles.imageContainer}>
              <MaskedView
                style={{ width: "100%", height: "100%" }}
                maskElement={
                  <LinearGradient
                    style={{ flex: 1 }}
                    colors={["black", "black", "transparent"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 0, y: 0.95 }}
                  />
                }
              >
                <Image
                  source={startImage}
                  style={styles.image}
                  resizeMode="contain"
                />
              </MaskedView>
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
};

export default StartScreen;
