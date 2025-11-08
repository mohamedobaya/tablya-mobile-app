import { useDispatch, useSelector } from "react-redux";
import Router from "../router/Router";
import { useEffect } from "react";
import { loadTheme } from "../lib/redux/features/themeSlice";
import { loadUserFromStorage } from "../lib/redux/features/auth/loginSlice";
import { StatusBar } from "react-native";

const Main = () => {
  const dispatch = useDispatch();
  const { isInitialized } = useSelector((state) => state.auth);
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
      <Router />
      <StatusBar />
    </>
  );
};

export default Main;
