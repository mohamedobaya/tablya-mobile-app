import { Provider, useSelector } from "react-redux";
import { useFonts } from "expo-font";
import { store } from "./database/redux/store";
import Main from "./src/Main";

export default function App() {
  // font settings
  const [fontsLoaded] = useFonts({
    Alexandria: require("./assets/fonts/Alexandria.ttf"),
  });
  if (!fontsLoaded) return null;

  return (
    <Provider store={store}>
      <Main />
    </Provider>
  );
}
