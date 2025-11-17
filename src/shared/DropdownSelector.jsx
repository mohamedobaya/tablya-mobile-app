import {
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Pressable,
} from "react-native";
import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import { CaretDownIcon, CaretUpIcon, FunnelIcon } from "phosphor-react-native";
import AppText from "./AppText";

const DropdownSelector = ({
  categories,
  selectedCategory,
  setSelectedCategory,
}) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  // button logic
  const [isOpened, setOpened] = useState(false);
  const buttonRef = useRef(null);
  const [menuPosition, setMenuPosition] = useState({ top: 0, right: 0 });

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
  const selectedCategoryLabel = () => {
    const option = categories.find((opt) => opt.value === selectedCategory);
    return option?.label || ""; // Returns empty string if not found
  };
  const handleMenuItemPress = (item) => {
    setSelectedCategory(item.value);
    setOpened(false);
  };

  return (
    <View style={style.container}>
      <TouchableOpacity
        ref={buttonRef}
        onPress={handleToggle}
        style={style.menuButton}
      >
        <FunnelIcon weight="fill" color={theme.white} size={12} />
        <AppText style={style.menuButtonTxt}>{selectedCategoryLabel()}</AppText>
        {isOpened ? (
          <CaretUpIcon color={theme.white} size={12} weight="bold" />
        ) : (
          <CaretDownIcon color={theme.white} size={12} weight="bold" />
        )}
      </TouchableOpacity>
      <Modal
        visible={isOpened}
        transparent={true}
        animationType="fade"
        onRequestClose={handleClose}
      >
        <Pressable style={style.modalOverlay} onPress={handleClose}>
          <View
            style={[
              style.menuDropdown,
              {
                position: "absolute",
                top: menuPosition.top,
                right: menuPosition.right,
              },
            ]}
          >
            {categories.map((item, index) => (
              <View key={index}>
                <TouchableOpacity
                  style={[style.menuItem]}
                  onPress={() => handleMenuItemPress(item)}
                  activeOpacity={item.type === "toggle" ? 1 : 0.7}
                >
                  <View
                    style={[
                      style.menuItemContent,
                      item.value === selectedCategory && style.menuItemActive,
                    ]}
                  >
                    <View style={style.menuItemLeft}>
                      <AppText style={{ ...style.menuText }}>
                        {item.label}
                      </AppText>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    container: {
      position: "relative",
      zIndex: 1000,
    },
    menuButton: {
      backgroundColor: theme.bgFixed,
      borderRadius: 16,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      padding: 10,
    },
    menuButtonTxt: {
      color: theme.white,
      fontSize: 12,
      textTransform: "capitalize",
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent background
    },
    menuDropdown: {
      width: 238,
      backgroundColor: theme.bgFixed,
      paddingVertical: 10,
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
    menuItemActive: {
      backgroundColor: theme.white10a,
      borderRadius: 16,
      paddingVertical: 8,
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
      color: theme.white70a,
    },
    menuText: {
      flex: 1,
      color: theme.white70a,
      marginLeft: 12,
      fontSize: 16,
      fontWeight: "300",
      textTransform: "capitalize",
    },
    switchContainer: {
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
      backgroundColor: theme.white10a,
    },
  });
};

export default DropdownSelector;
