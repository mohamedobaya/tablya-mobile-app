import { StyleSheet, TouchableOpacity } from "react-native";
import { HeartIcon } from "phosphor-react-native";
import { useSelector } from "react-redux";
import {
  useToggleFavoriteCookerMutation,
  useGetFavoriteCookersByCustomerQuery,
} from "../../../lib/redux/APIs/favouritesAPI";
import { showToast } from "../feedback/toasters";

const LikeBtn = ({ cookerID, cookerName }) => {
  const userData = useSelector((state) => state.auth.userData);
  const theme = useSelector((state) => state.theme.colors);
  const style = getStyle(theme);

  // Extract user ID safely with null checks
  const userId = userData?.session?.user?.id;

  // Get the list of favorite cookers (skip if no userId)
  const { data: favoriteCookers = [] } = useGetFavoriteCookersByCustomerQuery(
    userId,
    {
      skip: !userId, // Don't fetch if user isn't logged in
    }
  );

  // Check if this cooker is in favorites
  const isFavourite = favoriteCookers.includes(cookerID);

  // Get the mutation function
  const [toggleFavorite, { isLoading }] = useToggleFavoriteCookerMutation();

  const handleToggleFavorite = async () => {
    if (!userId) {
      console.warn("User not logged in");
      return;
    }
    // successToast("Liked", "Liked");
    try {
      await toggleFavorite({
        customerId: userId,
        cookerId: cookerID,
      }).unwrap();

      if (!isFavourite) showToast(`You liked ${cookerName}`, "");
      else showToast(`You unliked ${cookerName}`, "");
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
    }
  };

  // Optionally: don't render if user isn't logged in
  if (!userId) {
    return null;
  }

  return (
    <TouchableOpacity
      style={[style.favBtn, isFavourite && style.favBtnActive]}
      onPress={handleToggleFavorite}
      disabled={isLoading}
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
