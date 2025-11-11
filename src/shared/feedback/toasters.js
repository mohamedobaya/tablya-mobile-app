import Toast from "react-native-toast-message";

export const showToast = (text1, text2, type = "success") => {
  Toast.show({
    type: type,
    text1: text1,
    text2: text2,
  });
};
