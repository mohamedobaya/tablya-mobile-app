import {
  View,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "../../../layouts/Navbar";
import {
  EnvelopeSimpleIcon,
  PencilSimpleIcon,
  PhoneIcon,
  UserIcon,
} from "phosphor-react-native";
import AppText from "../../../shared/AppText";
import { useNavigation } from "@react-navigation/native";
import FormInput from "../../../components/forms/FormInput";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { getPersonalInfoStyle } from "../../../../assets/styles/customer/personalInfoStyle";
import { personalInfoSchema } from "../../../../lib/validation/personalInfoValidation";
import CustomBackBtn from "../../../shared/buttons/CustomBackBtn";
import CustomModal from "../../../shared/feedback/CustomModal";
import {
  useGetUserProfileQuery,
  useUpdateUserProfileMutation,
  useUploadAvatarMutation,
  useDeleteAvatarMutation,
} from "../../../../lib/redux/APIs/personalInfoSlice";
import Loading from "../../../shared/Loading";
import * as ImagePicker from "expo-image-picker";
import { useMemo } from "react";
import { loadUserFromStorage } from "../../../../lib/redux/features/auth/loginSlice";

const PersonalInfoScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme.colors);
  const { userData } = useSelector((state) => state.auth);

  const [updateUserProfile, { isLoading: isSubmitting }] =
    useUpdateUserProfileMutation();
  const [uploadAvatar, { isLoading: isUploading }] = useUploadAvatarMutation();
  const [deleteAvatar, { isLoading: isDeleting }] = useDeleteAvatarMutation();

  // Avatar cache key for forcing image reload
  const [avatarKey, setAvatarKey] = useState(Date.now());

  // Modal State
  const [modalConfig, setModalConfig] = useState({
    visible: false,
    title: "",
    message: "",
    showConfirm: true,
    showCancel: true,
    confirmText: "Confirm",
    cancelText: "Cancel",
    onConfirm: null,
    onCancel: null,
  });

  // Get user data from Redux (logged-in user) - memoize to prevent infinite loops
  const user = useMemo(
    () => ({
      id: userData?.user?.id,
      email: userData?.user?.email,
      firstName: userData?.user?.user_metadata?.first_name || "",
      lastName: userData?.user?.user_metadata?.last_name || "",
      phone: userData?.user?.user_metadata?.phone || "",
      avatar_url: userData?.user?.user_metadata?.avatar_url || "",
      name:
        userData?.user?.user_metadata?.name ||
        `${userData?.user?.user_metadata?.first_name || ""} ${
          userData?.user?.user_metadata?.last_name || ""
        }`.trim(),
    }),
    [userData?.user?.id, userData?.user?.email, userData?.user?.user_metadata]
  );

  const isLoading = !userData;

  const formStyle = getPersonalInfoStyle(theme);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(personalInfoSchema),
    defaultValues: {
      fname: "",
      lname: "",
      email: "",
      phone: "",
    },
  });

  // Update form values when user data is loaded
  useEffect(() => {
    if (user && userData) {
      reset({
        fname: user.firstName || "",
        lname: user.lastName || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user, userData, reset]);

  const hideModal = () => {
    setModalConfig((prev) => ({ ...prev, visible: false }));
  };

  // Request permissions and pick image
  const pickImage = async () => {
    try {
      // Request permission
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "Sorry, we need camera roll permissions to upload a photo."
        );
        return;
      }

      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        const asset = result.assets[0];

        // Create file object for upload
        const file = {
          uri: asset.uri,
          type:
            asset.type === "image"
              ? "image/jpeg"
              : asset.mimeType || "image/jpeg",
          name: asset.fileName || `photo_${Date.now()}.jpg`,
        };

        // Upload the image
        await handleAvatarUpload(file);
      }
    } catch (error) {
      console.error("Error picking image:", error);
      Alert.alert("Error", "Failed to pick image. Please try again.");
    }
  };

  // Handle avatar upload
  const handleAvatarUpload = async (file) => {
    try {
      const result = await uploadAvatar(file).unwrap();

      // Refresh user session to get updated avatar_url
      await dispatch(loadUserFromStorage());
      
      // Update avatar key to bust cache
      setAvatarKey(Date.now());

      setModalConfig({
        visible: true,
        title: "Success",
        message: "Avatar uploaded successfully!",
        showConfirm: true,
        showCancel: false,
        confirmText: "OK",
        onConfirm: hideModal,
        onCancel: hideModal,
      });
    } catch (error) {
      console.error("Avatar upload failed:", error);
      setModalConfig({
        visible: true,
        title: "Upload Failed",
        message: error?.message || "Failed to upload avatar. Please try again.",
        showConfirm: true,
        showCancel: false,
        confirmText: "OK",
        onConfirm: hideModal,
        onCancel: hideModal,
      });
    }
  };

  // Handle avatar options (upload or delete)
  const handleAvatarPress = () => {
    if (user?.avatar_url) {
      // Show options: Change or Remove
      Alert.alert("Profile Photo", "What would you like to do?", [
        {
          text: "Change Photo",
          onPress: pickImage,
        },
        {
          text: "Remove Photo",
          onPress: handleDeleteAvatar,
          style: "destructive",
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ]);
    } else {
      // No avatar, just upload
      pickImage();
    }
  };

  // Handle avatar deletion
  const handleDeleteAvatar = async () => {
    try {
      await deleteAvatar().unwrap();

      // Refresh user session to clear avatar_url
      await dispatch(loadUserFromStorage());
      
      // Update avatar key to bust cache
      setAvatarKey(Date.now());

      setModalConfig({
        visible: true,
        title: "Success",
        message: "Avatar removed successfully!",
        showConfirm: true,
        showCancel: false,
        confirmText: "OK",
        onConfirm: hideModal,
        onCancel: hideModal,
      });
    } catch (error) {
      console.error("Avatar deletion failed:", error);
      setModalConfig({
        visible: true,
        title: "Delete Failed",
        message: error?.message || "Failed to remove avatar. Please try again.",
        showConfirm: true,
        showCancel: false,
        confirmText: "OK",
        onConfirm: hideModal,
        onCancel: hideModal,
      });
    }
  };

  const onSubmit = async (data) => {
    try {
      await updateUserProfile({
        firstName: data.fname,
        lastName: data.lname,
        email: data.email,
        phone: data.phone,
      }).unwrap();

      setModalConfig({
        visible: true,
        title: "Success",
        message: "Your personal information has been updated successfully!",
        showConfirm: true,
        showCancel: false,
        confirmText: "OK",
        onConfirm: hideModal,
        onCancel: hideModal,
      });
    } catch (error) {
      console.error("Update failed", error);
      setModalConfig({
        visible: true,
        title: "Update Failed",
        message:
          error?.message || "Could not update profile. Please try again.",
        showConfirm: true,
        showCancel: false,
        confirmText: "OK",
        onConfirm: hideModal,
        onCancel: hideModal,
      });
    }
  };

  const onError = (errors) => {
    console.log("Form validation errors:", errors);

    setModalConfig({
      visible: true,
      title: "Validation Error",
      message: "Please check all fields and try again.",
      showConfirm: true,
      showCancel: false,
      confirmText: "OK",
      onConfirm: hideModal,
      onCancel: hideModal,
    });
  };

  const handleDiscard = () => {
    setModalConfig({
      visible: true,
      title: "Discard Changes",
      message: "Are you sure you want to discard all changes?",
      showConfirm: true,
      showCancel: true,
      confirmText: "Discard",
      cancelText: "Cancel",
      onConfirm: () => {
        if (user) {
          const nameParts = user.name?.trim().split(" ") || ["", ""];
          reset({
            fname: nameParts[0] || "",
            lname: nameParts[1] || "",
            email: user.email || "",
            phone: user.phone || "",
          });
        }
        hideModal();
        navigation.goBack();
      },
      onCancel: hideModal,
    });
  };

  if (isLoading || isSubmitting || isUploading || isDeleting) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
        <Navbar />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Loading
            visible={isLoading || isSubmitting || isUploading || isDeleting}
          />
        </View>
      </SafeAreaView>
    );
  }

  if (isLoading || !user || !user.id) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
        <Navbar />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <AppText style={{ color: theme.textMain }}>
            Failed to load user data
          </AppText>
          <CustomBackBtn text="Personal Info" icon={UserIcon} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
      <Navbar />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
          }}
        >
          <CustomBackBtn text="Personal Info" icon={UserIcon} />
          <View style={formStyle.container}>
            <TouchableOpacity onPress={handleAvatarPress}>
              <View style={formStyle.avatarContainer}>
                {!user.avatar_url ? (
                  <View style={formStyle.avatar}>
                    <AppText style={formStyle.avatarTxt}>{`${
                      user.firstName?.[0] || ""
                    }`}</AppText>
                  </View>
                ) : (
                  <Image
                    style={formStyle.avatar}
                    source={{ uri: `${user.avatar_url}?t=${avatarKey}` }}
                    key={avatarKey}
                  />
                )}
                <View style={formStyle.avatarPlus}>
                  <PencilSimpleIcon
                    weight="fill"
                    color={theme.mainFixed}
                    size={18}
                  />
                </View>
              </View>
            </TouchableOpacity>
            <FormInput
              name="fname"
              control={control}
              error={errors.fname}
              icon={UserIcon}
              label="First Name"
              showEditIcon={true}
              placeholder="Enter your first name"
            />
            <FormInput
              name="lname"
              control={control}
              error={errors.lname}
              icon={UserIcon}
              label="Last Name"
              showEditIcon={true}
              placeholder="Enter your last name"
            />
            <FormInput
              name="email"
              control={control}
              error={errors.email}
              icon={EnvelopeSimpleIcon}
              label="Email"
              editable={false}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <FormInput
              name="phone"
              control={control}
              error={errors.phone}
              icon={PhoneIcon}
              label="Phone"
              showEditIcon={true}
              placeholder="Enter your phone"
              keyboardType="phone-pad"
            />
            <TouchableOpacity
              style={formStyle.submitBtn}
              activeOpacity={0.8}
              onPress={handleSubmit(onSubmit, onError)}
            >
              <AppText style={formStyle.submitText}>Save Changes</AppText>
            </TouchableOpacity>
            <TouchableOpacity
              style={formStyle.cancelBtn}
              activeOpacity={0.8}
              onPress={handleDiscard}
            >
              <AppText style={formStyle.cancelText}>Discard Changes</AppText>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <CustomModal
        visible={modalConfig.visible}
        title={modalConfig.title}
        message={modalConfig.message}
        showConfirm={modalConfig.showConfirm}
        showCancel={modalConfig.showCancel}
        confirmText={modalConfig.confirmText}
        cancelText={modalConfig.cancelText}
        onConfirm={modalConfig.onConfirm}
        onCancel={modalConfig.onCancel}
        onClose={hideModal}
        theme={theme}
      />
    </SafeAreaView>
  );
};

export default PersonalInfoScreen;
