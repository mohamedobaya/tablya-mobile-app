import {
  View,
  StyleSheet,
  Modal,
  ActivityIndicator,
  Image as RNImage,
} from "react-native";
import { useSelector } from "react-redux";
import { useState } from "react";
import { Image } from "expo-image";

// Import GIF outside the component for better caching
const loadingGif = require("../../assets/tablya_loading.gif");

const Loading = ({ visible = false, isSolid = true }) => {
  const theme = useSelector((state) => state.theme.colors);
  const [gifLoaded, setGifLoaded] = useState(false);

  if (!visible) return null;

  return (
    <Modal
      transparent
      animationType="none"
      visible={visible}
      statusBarTranslucent
    >
      <View
        style={[
          styles.container,
          { backgroundColor: isSolid ? theme.bgThird : "rgba(0, 0, 0, 0.7)" },
        ]}
      >
        <View
          style={[styles.loadingBox, { backgroundColor: theme.bgSecondary }]}
        >
          <Image
            source={loadingGif}
            style={[styles.gif, { opacity: gifLoaded ? 1 : 0 }]}
            contentFit="contain" // like resizeMode
            transition={300} // smooth fade-in
            cachePolicy="memory-disk" // ✅ caching enabled
            onLoadEnd={() => setGifLoaded(true)}
            onError={() => setGifLoaded(true)}
          />

          {/* Fallback spinner while GIF loads */}
          {!gifLoaded && (
            <ActivityIndicator
              size="large"
              color={theme.mainFixed}
              style={styles.fallbackSpinner}
            />
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingBox: {
    padding: 30,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 150,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  gif: {
    width: 150,
    height: 150,
  },
  fallbackSpinner: {
    position: "absolute",
  },
});

export default Loading;
