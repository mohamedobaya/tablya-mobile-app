import { View, StyleSheet, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import {
  CircleIcon,
  MapPinIcon,
  PencilSimpleIcon,
  RadioButtonIcon,
  TrashIcon,
} from "phosphor-react-native";
import { useSetPrimaryAddressMutation } from "../../../lib/redux/APIs/addressAPI";
import Loading from "../../shared/Loading";
import { showToast } from "../../shared/feedback/toasters";

const AddressCard = ({ address }) => {
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  const [setPrimaryAddress, { isLoading: isSettingPrimary }] =
    useSetPrimaryAddressMutation();

  const handleSetPrimary = () => {
    try {
      setPrimaryAddress(address.id);
      showToast("Success", "New primary address is set");
    } catch (error) {
      showToast("Error", error.message);
    }
  };
  //   if (isSettingPrimary) return <Loading visible={isSettingPrimary} />;

  return (
    <View style={style.container}>
      <TouchableOpacity activeOpacity={0.7} onPress={handleSetPrimary}>
        {address.is_default ? (
          <RadioButtonIcon size={30} color={theme.mainFixed} weight={"fill"} />
        ) : (
          <CircleIcon size={30} color={theme.textSub} weight={"regular"} />
        )}
      </TouchableOpacity>
      <View style={[style.card, address.is_default && style.cardActive]}>
        <View style={style.locationIcon}>
          <MapPinIcon size={32} color={theme.mainFixed} weight="fill" />
        </View>
        <View style={style.content}>
          <View style={style.details}>
            <View style={style.header}>
              <AppText style={style.label}>{address.label}</AppText>
              {address.is_default && (
                <View style={style.badge}>
                  <AppText style={style.badgeTxt}>Primary</AppText>
                </View>
              )}
            </View>
            {/* <AppText>{`${address.building_no}`}</AppText> */}
            <AppText style={style.locationTxt}>{`${address.city}`}</AppText>
            <AppText style={style.locationTxt}>{`${address.street}`}</AppText>
          </View>
          <View style={style.actionContainer}>
            <TouchableOpacity activeOpacity={0.5}>
              <PencilSimpleIcon color={theme.textSub} weight="fill" size={22} />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.5}>
              <TrashIcon color={theme.error} weight="fill" size={22} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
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
      //   height: 56,
      padding: 4,
      alignSelf: "center",
      //   justifyContent: "center",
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
      //   width: 46,
      //   height: 46,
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
      //   justifyContent: "space-between",
      paddingVertical: 4,
      gap: 5,
    },
    details: {},
    label: {
      color: theme.textMain,
      fontSize: 18,
      fontWeight: 500,
    },
    badge: {
      backgroundColor: theme.success10a,
      padding: 4,
      borderRadius: 16,
    },
    badgeTxt: {
      color: theme.success,
      fontSize: 8,
    },
    actionContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingRight: 10,
    },
  });
};

export default AddressCard;
