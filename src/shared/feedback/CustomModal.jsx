import { Modal, View, TouchableOpacity, StyleSheet } from "react-native";
import AppText from "../AppText";

const CustomModal = ({
  visible,
  onClose,
  title = "test",
  message = "test",
  showConfirm = true,
  showCancel = true,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  theme, // Pass theme colors from parent
  isWarning = false,
}) => {
  const styles = getStyles(theme);
  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    if (onClose) onClose();
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    if (onClose) onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <TouchableOpacity
          activeOpacity={1}
          onPress={(e) => e.stopPropagation()}
        >
          <View
            style={[
              styles.modalContainer,
              { backgroundColor: theme?.bgThird || "#fff" },
              isWarning && styles.warning,
            ]}
          >
            {/* Title */}
            {title && (
              <AppText
                style={[styles.title, { color: theme?.textMain || "#000" }]}
              >
                {title}
              </AppText>
            )}

            {/* Message */}
            {message && (
              <AppText
                style={[styles.message, { color: theme?.textSub || "#666" }]}
              >
                {message}
              </AppText>
            )}

            {/* Buttons */}
            {(showConfirm || showCancel) && (
              <View style={styles.buttonContainer}>
                {showCancel && (
                  <TouchableOpacity
                    style={[
                      styles.button,
                      styles.cancelButton,
                      { borderColor: theme?.textSub || "#999" },
                    ]}
                    onPress={handleCancel}
                    activeOpacity={0.7}
                  >
                    <AppText
                      style={[
                        styles.buttonText,
                        { color: theme?.textSub || "#666" },
                      ]}
                    >
                      {cancelText}
                    </AppText>
                  </TouchableOpacity>
                )}

                {showConfirm && (
                  <TouchableOpacity
                    style={[
                      styles.button,
                      styles.confirmButton,
                      { backgroundColor: theme?.mainFixed || "#007AFF" },
                    ]}
                    onPress={handleConfirm}
                    activeOpacity={0.7}
                  >
                    <AppText style={[styles.buttonText, styles.confirmText]}>
                      {confirmText}
                    </AppText>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
};

const getStyles = (theme) => {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContainer: {
      width: "85%",
      maxWidth: 400,
      borderRadius: 16,
      padding: 24,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    title: {
      fontSize: 20,
      fontWeight: "600",
      marginBottom: 12,
      // textAlign: "center",
    },
    message: {
      fontSize: 16,
      lineHeight: 24,
      marginBottom: 24,
      // textAlign: "center",
    },
    buttonContainer: {
      flexDirection: "row",
      gap: 12,
      justifyContent: "center",
    },
    button: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
    },
    cancelButton: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: theme.textSub,
    },
    confirmButton: {
      borderWidth: 0,
    },
    buttonText: {
      fontSize: 16,
      fontWeight: "500",
      borderColor: theme.textMain,
    },
    confirmText: {
      color: theme.white,
    },
    warning: {
      borderWidth: 3,
      borderColor: theme.mainFixed,
    },
  });
};

export default CustomModal;
