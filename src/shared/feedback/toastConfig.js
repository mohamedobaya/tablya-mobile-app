import { Text, View } from "react-native";
import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";

/*
  1. Create the config
*/
export const toastConfig = (theme) => {
  return {
    /*
Overwrite 'success' type,
by modifying the existing `BaseToast` component
*/
    success: (props) => (
      <BaseToast
        {...props}
        style={{
          borderLeftColor: theme.mainFixed,

          backgroundColor: theme.bgSecond,

          marginTop: 50,
        }}
        contentContainerStyle={{ paddingHorizontal: 15 }}
        text1Style={{
          fontSize: 16,
          color: theme.textMain,
          fontWeight: "700",
        }}
        text2Style={{
          fontSize: 12,
          color: theme.textSub,
        }}
      />
    ),
    /*
Overwrite 'error' type,
by modifying the existing `ErrorToast` component
*/
    error: (props) => (
      <ErrorToast
        {...props}
        text1Style={{
          fontSize: 17,
        }}
        text2Style={{
          fontSize: 15,
        }}
      />
    ),
    /*
Or create a completely new type - `tomatoToast`,
building the layout from scratch.

I can consume any custom `props` I want.
They will be passed when calling the `show` method (see below)
*/
  };
};
