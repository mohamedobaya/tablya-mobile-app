import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Switch,
  Modal,
  Image,
  Pressable,
  Dimensions,
  Platform,
} from "react-native";
import {
  ListIcon,
  XIcon,
  UserIcon,
  WalletIcon,
  SunIcon,
  MoonIcon,
  TranslateIcon,
  SignOutIcon,
  MapPinIcon,
  LockKeyIcon,
} from "phosphor-react-native";
import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PATHS } from "../../../router/paths";
import { useNavigation } from "@react-navigation/native";
import { logoutUser } from "../../../lib/redux/features/auth/loginSlice";
import { toggleTheme } from "../../../lib/redux/features/themeSlice";
import colors from "../../../assets/themes/color";

const MenuButton = ({ avatarURL }) => {
  const dispatch = useDispatch();
  const { navigate } = useNavigation();

  const [isOpened, setOpened] = useState(false);
  const [isArabic, setIsArabic] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ top: 0, right: 0 });
  const [screenDimensions, setScreenDimensions] = useState(
    Dimensions.get("window")
  );
  const buttonRef = useRef(null);

  // Listen for screen dimension changes
  useEffect(() => {
    const subscription = Dimensions.addEventListener("change", ({ window }) => {
      setScreenDimensions(window);
      // Close menu on orientation change
      setOpened(false);
    });

    return () => subscription?.remove();
  }, []);

  const handleToggle = () => {
    if (!isOpened) {
      buttonRef.current?.measure((x, y, width, height, pageX, pageY) => {
        const { width: screenWidth, height: screenHeight } = screenDimensions;
        const menuWidth = getMenuWidth(screenWidth);
        const menuHeight = 400; // Approximate menu height
        const gap = 10;
        const margin = 10;

        let top = pageY + height + gap;
        const right = margin; // Always position on the right side

        // Check if menu fits below the button
        if (top + menuHeight > screenHeight) {
          // Position above the button if not enough space below
          top = pageY - menuHeight - gap;
        }

        // Ensure menu doesn't go off screen vertically
        if (top < 0) {
          top = margin;
        }
        if (top + menuHeight > screenHeight) {
          top = screenHeight - menuHeight - margin;
        }

        setMenuPosition({ top, right });
        setOpened(true);
      });
    } else {
      setOpened(false);
    }
  };

  const handleClose = () => {
    setOpened(false);
  };

  // Calculate menu width based on screen size
  const getMenuWidth = (screenWidth) => {
    // Menu width is always 25% of screen width
    return screenWidth * 0.55;
  };

  // Calculate font size based on screen size
  const getFontSize = (screenWidth) => {
    if (screenWidth < 360) return 14;
    if (screenWidth < 768) return 16;
    return 18;
  };

  // Calculate icon size based on screen size
  const getIconSize = (screenWidth) => {
    if (screenWidth < 360) return 14;
    if (screenWidth < 768) return 16;
    return 18;
  };

  const themeMode = useSelector((state) => state.theme.mode);
  const isDarkMode = themeMode === "dark";

  const iconSize = getIconSize(screenDimensions.width);
  const fontSize = getFontSize(screenDimensions.width);

  const themeIcon = isDarkMode ? (
    <SunIcon size={iconSize} color={colors.dark.white70a} />
  ) : (
    <MoonIcon size={iconSize} color={colors.dark.white70a} />
  );

  const handleLanguageToggle = () => {
    setIsArabic(!isArabic);
    // TODO: Implement language change logic
  };

  const menuItems = [
    {
      id: 1,
      label: "Personal info",
      icon: <UserIcon size={iconSize} color={colors.dark.white70a} />,
      color: colors.dark.white70a,
      type: "navigation",
      action: () => {
        navigate(PATHS.PERSONEL_INFO_SCREEN);
        handleClose();
      },
    },
    {
      id: 2,
      label: "Addresses",
      icon: <MapPinIcon size={iconSize} color={colors.dark.white70a} />,
      color: colors.dark.white70a,
      type: "navigation",
      action: () => {
        navigate(PATHS.ADDRESS_SCREEN);
        handleClose();
      },
    },
    {
      id: 3,
      label: "Password",
      icon: <LockKeyIcon size={iconSize} color={colors.dark.white70a} />,
      color: colors.dark.white70a,
      type: "navigation",
      action: () => {
        navigate(PATHS.PASSWORD_SCREEN);
        handleClose();
      },
    },
    {
      id: 4,
      label: `${isDarkMode ? "Light" : "Dark"} mode`,
      icon: themeIcon,
      color: colors.dark.white70a,
      type: "toggle",
      toggleValue: isDarkMode,
      action: () => {
        dispatch(toggleTheme());
      },
    },
    {
      id: 6,
      label: "Log out",
      color: colors.dark.mainFixed,
      icon: <SignOutIcon size={iconSize} color={colors.dark.mainFixed} />,
      type: "navigation",
      action: async () => {
        handleClose();
        await dispatch(logoutUser());
        navigate(PATHS.MAIN_ROUTER);
      },
    },
  ];

  const handleMenuItemPress = (item) => {
    if (item.type === "navigation") {
      setOpened(false);
    }
    item.action();
  };

  const menuWidth = getMenuWidth(screenDimensions.width);
  const styles = getStyles(screenDimensions.width, fontSize);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        ref={buttonRef}
        onPress={handleToggle}
        style={styles.menuButton}
      >
        {isOpened ? (
          <XIcon size={35} weight="bold" color="white" />
        ) : avatarURL ? (
          <Image
            source={{ uri: avatarURL }}
            style={{
              width: 35,
              height: 35,
              borderWidth: 2,
              borderColor: colors.dark.mainFixed,
              borderRadius: 100,
            }}
          />
        ) : (
          <ListIcon size={35} weight="bold" color="white" />
        )}
      </TouchableOpacity>

      <Modal
        visible={isOpened}
        transparent={true}
        animationType="fade"
        onRequestClose={handleClose}
      >
        <Pressable style={styles.modalOverlay} onPress={handleClose}>
          <View
            style={[
              styles.menuDropdown,
              {
                position: "absolute",
                width: menuWidth,
                top: menuPosition.top,
                right: menuPosition.right,
              },
            ]}
          >
            {menuItems.map((item, index) => (
              <View key={item.id}>
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => handleMenuItemPress(item)}
                  activeOpacity={item.type === "toggle" ? 1 : 0.7}
                >
                  <View style={styles.menuItemContent}>
                    <View style={styles.menuItemLeft}>
                      {item.icon}
                      <Text style={{ ...styles.menuText, color: item.color }}>
                        {item.label}
                      </Text>
                    </View>

                    {item.type === "toggle" && (
                      <View style={styles.switchContainer}>
                        <Switch
                          value={item.toggleValue}
                          onValueChange={item.action}
                          trackColor={{
                            false: colors.dark.white30a,
                            true: colors.dark.mainFixed,
                          }}
                          thumbColor={
                            item.toggleValue
                              ? colors.dark.white
                              : colors.dark.white70a
                          }
                          ios_backgroundColor={colors.dark.white30a}
                          style={styles.switch}
                        />
                      </View>
                    )}
                  </View>
                </TouchableOpacity>
                {(index === 2 || index === 3) && (
                  <View style={styles.divider} />
                )}
              </View>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const getStyles = (screenWidth, fontSize) => {
  const padding = screenWidth < 360 ? 10 : 12;
  const borderRadius = screenWidth < 360 ? 12 : 16;

  return StyleSheet.create({
    container: {
      position: "relative",
      zIndex: 1000,
    },
    menuButton: {
      padding: 10,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
    },
    menuDropdown: {
      backgroundColor: colors.dark.bgFixed,
      borderRadius: borderRadius,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
      overflow: "hidden",
    },
    menuItem: {
      padding: padding,
    },
    menuItemContent: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    menuItemLeft: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
    menuText: {
      marginLeft: screenWidth < 360 ? 8 : 12,
      fontSize: fontSize,
      fontWeight: "300",
    },
    switchContainer: {
      margin: 0,
      marginLeft: 10,
      alignSelf: "center",
    },
    switch: {
      transform: [{ scaleX: 0.6 }, { scaleY: 0.6 }],
    },
    divider: {
      margin: 0,
      padding: 0,
      height: 1,
      width: "100%",
      backgroundColor: colors.dark.white10a,
    },
  });
};

export default MenuButton;
