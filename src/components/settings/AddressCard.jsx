import { View, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import {
  CircleIcon,
  MapPinIcon,
  PencilSimpleIcon,
  RadioButtonIcon,
  TrashIcon,
} from "phosphor-react-native";
import {
  useSetPrimaryAddressMutation,
  useDeleteAddressMutation,
} from "../../../lib/redux/APIs/addressAPI";
import Loading from "../../shared/Loading";
import { showToast } from "../../shared/feedback/toasters";
import AddressModal from "./AddressModal"; // Import the modal

const AddressCard = ({ address }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  // State for controlling modal visibility
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);

  const [setPrimaryAddress, { isLoading: isSettingPrimary }] =
    useSetPrimaryAddressMutation();
  const [deleteAddress, { isLoading: isDeleting }] = useDeleteAddressMutation();

  const handleSetPrimary = async () => {
    if (address.is_default) return;
    try {
      await setPrimaryAddress(address.id).unwrap();
      showToast("Success", "New primary address is set");
    } catch (error) {
      const msg = error?.data?.message || "Failed to set primary address.";
      showToast("Error", msg);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to delete this address?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteAddress(address.id).unwrap();
              showToast("Success", "Address deleted successfully.");
            } catch (error) {
              const msg = error?.data?.message || "Failed to delete address.";
              showToast("Error", msg);
            }
          },
        },
      ]
    );
  };

  // Open edit modal
  const handleEdit = () => {
    setIsEditModalVisible(true);
  };

  // Close edit modal
  const handleCloseModal = () => {
    setIsEditModalVisible(false);
  };

  // Handle successful edit
  const handleEditConfirm = () => {
    // The mutation is already handled inside AddressModal
    // Just close the modal after success
    setIsEditModalVisible(false);
  };

  if (isSettingPrimary || isDeleting)
    return <Loading visible={isSettingPrimary || isDeleting} isSolid={false} />;

  return (
    <>
      <View style={style.container}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleSetPrimary}
          disabled={isDeleting}
        >
          {address.is_default ? (
            <RadioButtonIcon
              size={30}
              color={theme.mainFixed}
              weight={"fill"}
            />
          ) : (
            <CircleIcon size={30} color={theme.textSub} weight={"regular"} />
          )}
        </TouchableOpacity>
        <View style={[style.card, address.is_default && style.cardActive]}>
          <View style={style.content}>
            <View style={style.details}>
              <View style={style.header}>
                <MapPinIcon size={16} color={theme.mainFixed} weight="fill" />
                <AppText style={style.label}>{address.label}</AppText>
                {address.is_default && (
                  <View style={style.badge}>
                    <AppText style={style.badgeTxt}>Primary</AppText>
                  </View>
                )}
              </View>
              <View style={{ padding: 5, gap: 2 }}>
                <AppText style={style.locationTxt}>{`${address.city}`}</AppText>
                <AppText
                  style={style.locationTxt}
                >{`${address.street}`}</AppText>
                <AppText style={style.locationTxt}>
                  {`Building No. ${address.building_no}`}
                </AppText>
              </View>
            </View>
            <View style={style.actionContainer}>
              {/* Edit Button */}
              <TouchableOpacity
                activeOpacity={0.5}
                onPress={handleEdit}
                disabled={isDeleting}
              >
                <PencilSimpleIcon
                  color={theme.textSub}
                  weight="fill"
                  size={26}
                />
              </TouchableOpacity>
              {/* Delete Button */}
              <TouchableOpacity
                activeOpacity={0.5}
                onPress={handleDelete}
                disabled={isDeleting}
              >
                <TrashIcon
                  color={isDeleting ? theme.textSub : theme.error}
                  weight="fill"
                  size={26}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Edit Modal */}
      <AddressModal
        visible={isEditModalVisible}
        onClose={handleCloseModal}
        title="Edit Address"
        confirmText="Update"
        onConfirm={handleEditConfirm}
        theme={theme}
        initialAddress={address}
      />
    </>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
    },
    card: {
      flex: 1,
      backgroundColor: theme.bgFourth,
      padding: 4,
      alignSelf: "center",
      justifyContent: "space-between",
      alignItems: "center",
      borderRadius: 16,
      borderWidth: 2,
      borderColor: theme.bgThird,
      flexDirection: "row",
      gap: 5,
    },
    cardActive: { borderColor: theme.mainFixed },
    locationIcon: {
      backgroundColor: theme.mainFixed10a,
      alignItems: "center",
      justifyContent: "center",
      padding: 8,
      borderRadius: 15,
    },
    locationTxt: {
      fontWeight: 10,
      color: theme.textSub,
    },
    content: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 4,
      gap: 5,
    },
    details: {
      padding: 10,
      justifyContent: "space-between",
    },
    label: {
      color: theme.textMain,
      fontSize: 18,
      fontWeight: 500,
      textTransform: "capitalize",
      padding: 1,
    },
    badge: {
      backgroundColor: theme.success10a,
      padding: 4,
      marginLeft: 10,
      borderRadius: 16,
    },
    badgeTxt: {
      color: theme.success,
      fontSize: 8,
    },
    actionContainer: {
      flexDirection: "column-reverse",
      justifyContent: "space-between",
      alignItems: "center",
      alignSelf: "stretch",
      padding: 10,
    },
  });
};

export default AddressCard;
