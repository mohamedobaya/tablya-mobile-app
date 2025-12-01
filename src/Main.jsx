import { useDispatch, useSelector } from "react-redux";
import Router from "../router/Router";
import { useEffect } from "react";
import { loadTheme } from "../lib/redux/features/themeSlice";
import { loadUserFromStorage } from "../lib/redux/features/auth/loginSlice";
import { StatusBar } from "react-native";
import Toast from "react-native-toast-message";
import { toastConfig } from "./shared/feedback/toastConfig";

const Main = () => {
  const dispatch = useDispatch();
  const { isInitialized } = useSelector((state) => state.auth);
  const theme = useSelector((state) => state.theme.colors);
  // const { isLoading } = useSelector((state) => state.theme);

  useEffect(() => {
    const initApp = async () => {
      await dispatch(loadTheme());
      await dispatch(loadUserFromStorage());
    };
    initApp();
  }, [dispatch]);

  // needed for intializing user
  if (!isInitialized) {
    // TODO: add a loading screen here
    return null;
  }

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.bgMain}
        translucent={false}
      />
      <Router />
      <Toast config={toastConfig(theme)} />
    </>
  );
};

export default Main;
