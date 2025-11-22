import {
  Modal,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { useState } from "react";
import {
  WarningCircleIcon,
  HamburgerIcon,
  TruckIcon,
  CurrencyDollarIcon,
} from "phosphor-react-native";
import AppText from "../../shared/AppText";

const ReportModal = ({
  visible,
  onClose,
  title = "Report a Problem",
  showConfirm = true,
  showCancel = true,
  confirmText = "Submit Report",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  theme,
  isCheckingContent = false,
}) => {
  const [complaintTitle, setComplaintTitle] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState({
    title: "",
    category: "",
    description: "",
  });

  const styles = getStyles(theme);

  const categories = [
    {
      id: "food",
      label: "Food",
      icon: HamburgerIcon,
    },
    {
      id: "delivery",
      label: "Delivery",
      icon: TruckIcon,
    },
    {
      id: "money",
      label: "Money",
      icon: CurrencyDollarIcon,
    },
  ];

  const validateForm = () => {
    const newErrors = { title: "", category: "", description: "" };
    let isValid = true;

    if (complaintTitle.trim().length === 0) {
      newErrors.title = "Please enter a complaint title";
      isValid = false;
    } else if (complaintTitle.trim().length < 5) {
      newErrors.title = "Title must be at least 5 characters";
      isValid = false;
    }

    if (!selectedCategory) {
      newErrors.category = "Please select a problem category";
      isValid = false;
    }

    if (description.trim().length === 0) {
      newErrors.description = "Please describe the problem";
      isValid = false;
    } else if (description.trim().length < 10) {
      newErrors.description = "Description must be at least 10 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleConfirm = () => {
    if (!validateForm()) {
      return;
    }

    if (onConfirm) {
      onConfirm({
        title: complaintTitle.trim(),
        category: selectedCategory,
        description: description.trim(),
      });
    }

    if (onClose) onClose();

    // Reset values after submit
    resetForm();
  };

  const handleCancel = () => {
    if (onCancel) onCancel();
    if (onClose) onClose();
    resetForm();
  };

  const resetForm = () => {
    setComplaintTitle("");
    setSelectedCategory("");
    setDescription("");
    setErrors({ title: "", category: "", description: "" });
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    if (errors.category) {
      setErrors({ ...errors, category: "" });
    }
  };

  const handleTitleChange = (text) => {
    setComplaintTitle(text);
    if (errors.title) {
      setErrors({ ...errors, title: "" });
    }
  };

  const handleDescriptionChange = (text) => {
    setDescription(text);
    if (errors.description) {
      setErrors({ ...errors, description: "" });
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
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
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.scrollContent}
                  keyboardShouldPersistTaps="handled"
                  nestedScrollEnabled={true}
                >
                  {/* Title */}
                  {title && (
                    <View style={styles.headerContainer}>
                      <WarningCircleIcon
                        size={24}
                        color={theme?.error || "#FF3B30"}
                        weight="fill"
                      />
                      <AppText style={styles.title}>{title}</AppText>
                    </View>
                  )}

                  {/* Complaint Title Input */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>Complaint Title *</AppText>
                    <TextInput
                      style={[
                        styles.input,
                        errors.title ? styles.inputError : null,
                      ]}
                      placeholder="Brief title for your complaint"
                      placeholderTextColor={theme?.textSub || "#999"}
                      value={complaintTitle}
                      onChangeText={handleTitleChange}
                    />
                    {errors.title ? (
                      <AppText style={styles.errorText}>{errors.title}</AppText>
                    ) : null}
                  </View>

                  {/* Category Selector */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>Problem Category *</AppText>
                    <View style={styles.categoriesContainer}>
                      {categories.map((category) => {
                        const Icon = category.icon;
                        const isSelected = selectedCategory === category.id;

                        return (
                          <TouchableOpacity
                            key={category.id}
                            style={[
                              styles.categoryButton,
                              isSelected && styles.categoryButtonSelected,
                              errors.category &&
                                !isSelected &&
                                styles.categoryButtonError,
                            ]}
                            onPress={() => handleCategorySelect(category.id)}
                            activeOpacity={0.7}
                          >
                            <Icon
                              size={16}
                              color={
                                isSelected
                                  ? theme?.white || "#fff"
                                  : theme?.textMain || "#000"
                              }
                              weight={isSelected ? "fill" : "bold"}
                            />
                            <AppText
                              style={[
                                styles.categoryText,
                                isSelected && styles.categoryTextSelected,
                              ]}
                            >
                              {category.label}
                            </AppText>
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                    {errors.category ? (
                      <AppText style={styles.errorText}>
                        {errors.category}
                      </AppText>
                    ) : null}
                  </View>

                  {/* Description Textarea */}
                  <View style={styles.inputContainer}>
                    <AppText style={styles.label}>
                      Problem Description *
                    </AppText>
                    <TextInput
                      style={[
                        styles.textarea,
                        errors.description ? styles.textareaError : null,
                      ]}
                      placeholder="Please describe the problem in detail..."
                      placeholderTextColor={theme?.textSub || "#999"}
                      multiline
                      numberOfLines={5}
                      textAlignVertical="top"
                      value={description}
                      onChangeText={handleDescriptionChange}
                    />
                    <AppText style={styles.charCount}>
                      {description.length} characters
                    </AppText>
                    {errors.description ? (
                      <AppText style={styles.errorText}>
                        {errors.description}
                      </AppText>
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
                          disabled={isCheckingContent}
                        >
                          <AppText style={styles.cancelButtonText}>
                            {cancelText}
                          </AppText>
                        </TouchableOpacity>
                      )}

                      {showConfirm && (
                        <TouchableOpacity
                          style={[
                            styles.confirmButton,
                            isCheckingContent && styles.confirmButtonDisabled,
                          ]}
                          onPress={handleConfirm}
                          activeOpacity={0.7}
                          disabled={isCheckingContent}
                        >
                          <AppText style={styles.confirmButtonText}>
                            {isCheckingContent ? "Checking..." : confirmText}
                          </AppText>
                        </TouchableOpacity>
                      )}
                    </View>
                  )}
                </ScrollView>
              </View>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const getStyles = (theme) => {
  return StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.7)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalWrapper: {
      width: "100%",
      paddingHorizontal: 20,
      maxHeight: "90%",
    },
    modalContainer: {
      width: "100%",
      maxHeight: "100%",
      backgroundColor: theme?.bgThird || "#fff",
      borderRadius: 16,
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    scrollContent: {
      padding: 24,
      ...(Platform.OS === "android" && {
        paddingBottom: 40,
      }),
    },
    headerContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 20,
      gap: 12,
    },
    title: {
      fontSize: 20,
      fontWeight: "600",
      color: theme?.textMain || "#000",
    },
    inputContainer: {
      marginBottom: 20,
    },
    label: {
      fontSize: 14,
      fontWeight: "500",
      marginBottom: 8,
      color: theme?.textMain || "#000",
    },
    input: {
      borderWidth: 1,
      borderColor: theme?.textMain10a || "#E0E0E0",
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      color: theme?.textMain || "#000",
      backgroundColor: theme?.bgMain || "#fff",
      ...(Platform.OS === "android" && {
        paddingVertical: 8,
      }),
    },
    inputError: {
      borderColor: theme?.danger || "#FF3B30",
      borderWidth: 2,
    },
    categoriesContainer: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 12,
    },
    categoryButton: {
      flexDirection: "row",
      alignItems: "center",
      padding: 16,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme?.textMain10a || "#E0E0E0",
      backgroundColor: theme?.bgMain || "#fff",
      gap: 12,
    },
    categoryButtonSelected: {
      backgroundColor: theme?.mainFixed || "#007AFF",
      borderColor: theme?.mainFixed || "#007AFF",
    },
    categoryButtonError: {
      borderColor: theme?.danger || "#FF3B30",
    },
    categoryText: {
      fontSize: 12,
      fontWeight: "400",
      color: theme?.textMain || "#000",
    },
    categoryTextSelected: {
      color: theme?.white || "#fff",
      fontWeight: "500",
    },
    textarea: {
      borderWidth: 1,
      borderColor: theme?.textMain10a || "#E0E0E0",
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      minHeight: 120,
      color: theme?.textMain || "#000",
      backgroundColor: theme?.bgMain || "#fff",
      ...(Platform.OS === "android" && {
        textAlignVertical: "top",
        paddingTop: 12,
      }),
    },
    textareaError: {
      borderColor: theme?.danger || "#FF3B30",
      borderWidth: 2,
    },
    charCount: {
      fontSize: 12,
      color: theme?.textSub || "#999",
      marginTop: 4,
      textAlign: "right",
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
      marginTop: 4,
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
      borderColor: theme?.textSub || "#999",
    },
    confirmButton: {
      flex: 1,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: theme?.danger || "#FF3B30",
    },
    confirmButtonDisabled: {
      opacity: 0.6,
    },
    cancelButtonText: {
      fontSize: 16,
      fontWeight: "500",
      color: theme?.textSub || "#666",
    },
    confirmButtonText: {
      fontSize: 16,
      fontWeight: "500",
      color: theme?.white || "#fff",
    },
  });
};

export default ReportModal;
