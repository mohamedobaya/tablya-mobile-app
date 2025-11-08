import { StyleSheet, TouchableOpacity } from "react-native";

import { HeartIcon } from "phosphor-react-native";
import { useState } from "react";
import { useSelector } from "react-redux";

const LikeBtn = () => {
  const theme = useSelector((state) => state.theme.colors);
  const [isFavourite, setFavourite] = useState(false);
  const style = getStyle(theme);
  return (
    <TouchableOpacity
      style={[style.favBtn, isFavourite && style.favBtnActive]}
      onPress={() => setFavourite(!isFavourite)}
    >
      <HeartIcon
        size={22}
        weight={isFavourite ? "fill" : "regular"}
        color={isFavourite ? theme.mainFixed : theme.textSub}
      />
    </TouchableOpacity>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    favBtn: {
      borderRadius: 16,
      borderWidth: 1,
      padding: 8,
      borderColor: theme.textSub,
      backgroundColor: theme.bgThird,
    },
    favBtnActive: {
      borderColor: theme.bgSecond,
      backgroundColor: theme.bgSecond,
    },
  });
};

export default LikeBtn;
