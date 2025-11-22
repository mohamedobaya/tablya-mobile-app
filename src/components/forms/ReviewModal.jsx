import {
  Modal,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
import { useState } from "react";
import { StarIcon } from "phosphor-react-native";
import AppText from "../../shared/AppText";

const ReviewModal = ({
  visible,
  onClose,
  title = "Leave a Review",
  showConfirm = true,
  showCancel = true,
  confirmText = "Submit",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  theme,
}) => {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({ rating: "", message: "" });
  const styles = getStyles(theme);

  const validateForm = () => {
    const newErrors = { rating: "", message: "" };
    let isValid = true;

    if (rating === 0) {
      newErrors.rating = "Please select a rating";
      isValid = false;
    }

    if (message.trim().length === 0) {
      newErrors.message = "Please write a review message";
      isValid = false;
    } else if (message.trim().length < 10) {
      newErrors.message = "Review must be at least 10 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleConfirm = () => {
    if (!validateForm()) {
      return;
    }

    if (onConfirm) onConfirm({ rating, message: message.trim() });
    if (onClose) onClose();
    // Reset values after submit
    setRating(0);
    setMessage("");
    setErrors({ rating: "", message: "" });
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    if (onClose) onClose();
    // Reset values on cancel
    setRating(0);
    setMessage("");
    setErrors({ rating: "", message: "" });
  };

  const handleRatingChange = (star) => {
    setRating(star);
    // Clear rating error when user selects a rating
    if (errors.rating) {
      setErrors({ ...errors, rating: "" });
    }
  };

  const handleMessageChange = (text) => {
    setMessage(text);
    // Clear message error when user starts typing
    if (errors.message) {
      setErrors({ ...errors, message: "" });
    }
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
        <View style={styles.modalWrapper}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.modalContainer}>
              {/* Title */}
              {title && <AppText style={styles.title}>{title}</AppText>}

              {/* Rating Stars */}
              <View style={styles.ratingContainer}>
                <AppText style={styles.label}>Rating</AppText>
                <View style={styles.starsContainer}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity
                      key={star}
                      onPress={() => handleRatingChange(star)}
                      activeOpacity={0.7}
                    >
                      <StarIcon
                        size={36}
                        color={
                          star <= rating
                            ? theme?.warning || "#FFC107"
                            : theme?.textMain10a || "#E0E0E0"
                        }
                        weight={star <= rating ? "fill" : "regular"}
                      />
                    </TouchableOpacity>
                  ))}
                </View>
                {errors.rating ? (
                  <AppText style={styles.errorText}>{errors.rating}</AppText>
                ) : null}
              </View>

              {/* Message Textarea */}
              <View style={styles.inputContainer}>
                <AppText style={styles.label}>Message</AppText>
                <TextInput
                  style={[
                    styles.textarea,
                    errors.message ? styles.textareaError : null,
                  ]}
                  placeholder="Write your review here..."
                  placeholderTextColor={theme?.textSub || "#999"}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  value={message}
                  onChangeText={handleMessageChange}
                />
                {errors.message ? (
                  <AppText style={styles.errorText}>{errors.message}</AppText>
                ) : null}
              </View>

              {/* Buttons */}
              {(showConfirm || showCancel) && (
                <View style={styles.buttonContainer}>
                  {showCancel && (
                    <TouchableOpacity
                      style={styles.cancelButton}
                      onPress={handleCancel}
                      activeOpacity={0.7}
                    >
                      <AppText style={styles.cancelButtonText}>
                        {cancelText}
                      </AppText>
                    </TouchableOpacity>
                  )}

                  {showConfirm && (
                    <TouchableOpacity
                      style={styles.confirmButton}
                      onPress={handleConfirm}
                      activeOpacity={0.7}
                    >
                      <AppText style={styles.confirmButtonText}>
                        {confirmText}
                      </AppText>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const getStyles = (theme) => {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.9)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalWrapper: {
      width: "100%",
      paddingHorizontal: 20,
    },
    modalContainer: {
      width: "100%",
      backgroundColor: theme.bgThird || "#fff",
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
      marginBottom: 20,
      color: theme?.textMain || "#000",
    },
    ratingContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 14,
      fontWeight: "500",
      marginBottom: 8,
      color: theme?.textMain || "#000",
    },
    starsContainer: {
      flexDirection: "row",
      gap: 8,
    },
    inputContainer: {
      marginBottom: 24,
    },
    textarea: {
      borderWidth: 1,
      borderColor: theme?.textMain10a || "#E0E0E0",
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      minHeight: 100,
      color: theme?.textMain || "#000",
      backgroundColor: theme.bgMain || "#fff",
    },
    textareaError: {
      borderColor: theme?.danger || "#FF3B30",
      borderWidth: 2,
    },
    errorText: {
      color: theme?.danger || "#FF3B30",
      fontSize: 12,
      marginTop: 4,
      fontWeight: "400",
    },
    buttonContainer: {
      flexDirection: "row",
      gap: 12,
    },
    cancelButton: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: theme.textSub || "#999",
    },
    confirmButton: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme?.mainFixed || "#007AFF",
    },
    cancelButtonText: {
      fontSize: 16,
      fontWeight: "500",
      color: theme.textSub || "#666",
    },
    confirmButtonText: {
      fontSize: 16,
      fontWeight: "500",
      color: theme?.white || "#fff",
    },
  });
};

export default ReviewModal;
