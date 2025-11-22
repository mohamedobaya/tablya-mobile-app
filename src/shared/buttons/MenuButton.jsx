import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Switch,
  Modal,
  Pressable,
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
import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PATHS } from "../../../router/paths";
import { useNavigation } from "@react-navigation/native";
import { clearUserData } from "../../../lib/redux/features/auth/loginSlice";

import { toggleTheme } from "../../../lib/redux/features/themeSlice";
import colors from "../../../assets/themes/color";

const MenuButton = () => {
  // dispatch
  const dispatch = useDispatch();
  // navigation
  const { navigate } = useNavigation();
  // opening and closing menu
  const [isOpened, setOpened] = useState(false);
  const [isArabic, setIsArabic] = useState(false); // Language state
  const [menuPosition, setMenuPosition] = useState({ top: 0, right: 0 });
  const buttonRef = useRef(null);

  const handleToggle = () => {
    if (!isOpened) {
      // Measure button position when opening
      buttonRef.current?.measure((x, y, width, height, pageX, pageY) => {
        setMenuPosition({
          top: pageY + height + 10, // Position below button with 10px gap
          right: 10, // Right margin
        });
        setOpened(true);
      });
    } else {
      setOpened(false);
    }
  };

  const handleClose = () => {
    setOpened(false);
  };

  // theme handling
  const themeMode = useSelector((state) => state.theme.mode);
  const isDarkMode = themeMode === "dark";

  const themeIcon = isDarkMode ? (
    <SunIcon size={16} color={styles.menuIcon.color} />
  ) : (
    <MoonIcon size={16} color={styles.menuIcon.color} />
  );

  const handleLanguageToggle = () => {
    setIsArabic(!isArabic);
    // TODO: Implement language change logic
  };

  const menuItems = [
    {
      id: 1,
      label: "Personel info",
      icon: <UserIcon size={16} color={styles.menuIcon.color} />,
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
      icon: <MapPinIcon size={16} color={styles.menuIcon.color} />,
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
      icon: <LockKeyIcon size={16} color={styles.menuIcon.color} />,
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
        handleClose();
        handleClose();
      },
    },
    // {
    //   id: 5,
    //   label: "Arabic",
    //   color: colors.dark.white70a,
    //   icon: <TranslateIcon size={16} color={styles.menuIcon.color} />,
    //   type: "toggle",
    //   toggleValue: isArabic,
    //   action: () => {
    //     handleLanguageToggle();
    //     handleClose();
    //   },
    // },
    {
      id: 6,
      label: "Log out",
      color: colors.dark.mainFixed,
      icon: <SignOutIcon size={16} color={colors.dark.mainFixed} />,
      type: "navigation",
      action: () => {
        dispatch(clearUserData());
        handleClose();
        navigate(PATHS.MAIN_ROUTER);
      },
    },
  ];

  const handleMenuItemPress = (item) => {
    if (item.type === "navigation") {
      setOpened(false); // Close menu only for navigation items
    }
    item.action();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        ref={buttonRef}
        onPress={handleToggle}
        style={styles.menuButton}
      >
        {isOpened ? (
          <XIcon size={30} weight="bold" color="white" />
        ) : (
          <ListIcon size={30} weight="bold" color="white" />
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

const styles = StyleSheet.create({
  container: {
    position: "relative",
    zIndex: 1000,
  },
  menuButton: {
    padding: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent background
  },
  menuDropdown: {
    width: 238,
    backgroundColor: colors.dark.bgFixed,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: "hidden",
  },
  menuItem: {
    padding: 12,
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
  menuIcon: {
    color: colors.dark.white70a,
  },
  menuText: {
    marginLeft: 12,
    fontSize: 16,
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

export default MenuButton;
