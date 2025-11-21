import {
  View,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useSelector } from "react-redux";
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
} from "../../../../lib/redux/APIs/personalInfoSlice";
import Loading from "../../../shared/Loading";
import TablyaIcon from "../../../../assets/icon.png";

const PersonalInfoScreen = () => {
  const navigation = useNavigation();
  const theme = useSelector((state) => state.theme.colors);
  const [updateUserProfile, { isLoading: isSubmitting }] =
    useUpdateUserProfileMutation();

  const [uploadAvatar, { isLoading: isAvatarSubmitting }] =
    useUploadAvatarMutation();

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

  // Getting user data
  const { data: user, isLoading, isError } = useGetUserProfileQuery();
  console.log(user);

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
    if (user) {
      const nameParts = user.name?.trim().split(" ") || ["", ""];
      reset({
        fname: nameParts[0] || "",
        lname: nameParts[1] || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user, reset]);

  const hideModal = () => {
    setModalConfig((prev) => ({ ...prev, visible: false }));
  };

  const onSubmit = async (data) => {
    try {
      // 1. Call the API with the FORM DATA, not the old 'user' data
      // 2. Map 'fname/lname' to 'firstName/lastName' as expected by your Slice
      await updateUserProfile({
        firstName: data.fname,
        lastName: data.lname,
        email: data.email,
        phone: data.phone,
      }).unwrap();

      // 3. Show Success Modal ONLY after the API call succeeds
      setModalConfig({
        visible: true,
        title: "Success",
        message: "Your personal information has been updated successfully!",
        showConfirm: true,
        showCancel: false,
        confirmText: "OK",
        onConfirm: () => {
          hideModal();
          navigation.goBack();
        },
        onCancel: hideModal,
      });
    } catch (error) {
      console.error("Update failed", error);
      // Show Error Modal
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
        // Reset form to original values
        if (user) {
          const nameParts = user.name?.trim().split(" ") || ["", ""];
          reset({
            fname: nameParts[0] || "",
            lname: nameParts[1] || "",
            email: user.email || "",
            phone: user.phone || "",
            location: user.address || "",
          });
        }
        hideModal();
        navigation.goBack();
      },
      onCancel: hideModal,
    });
  };

  if (isLoading || isSubmitting) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.bgMain }}>
        <Navbar />
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          {/* <ActivityIndicator size="large" color={theme.mainFixed} /> */}
          <Loading visible={isLoading || isSubmitting} />
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !user) {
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
            <TouchableOpacity activeOpacity={0.7}>
              <View style={formStyle.avatarContainer}>
                {!user.avatar_url ? (
                  <View style={formStyle.avatar}>
                    <AppText
                      style={formStyle.avatarTxt}
                    >{`${user.firstName?.[0]}${user.lastName?.[0]}`}</AppText>
                  </View>
                ) : (
                  <Image
                    style={formStyle.avatar}
                    source={{ uri: user.avatar_url }}
                  />
                )}
                <View style={formStyle.avatarPlus}>
                  <PencilSimpleIcon weight="bold" color={theme.bgThird} />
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

      {/* Reusable Custom Modal Instance */}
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
