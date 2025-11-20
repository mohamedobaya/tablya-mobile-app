import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import AppText from "../../shared/AppText";
import Divider from "../../shared/Divider";
import {
  useAddReviewMutation,
  useGetReviewsByCookerIdQuery,
  useUpdateReviewMutation,
} from "../../../lib/redux/APIs/reviewsAPI";
import Loading from "../../shared/Loading";
import ReviewCounter from "./ReviewCounter";
import ReviewList from "./ReviewList";
import ReviewModal from "../forms/ReviewModal";
import { showToast } from "../../shared/feedback/toasters";

const CookerReview = ({ cooker }) => {
  const theme = useSelector((state) => state.theme.colors);
  const { id: customerId } = useSelector(
    (state) => state.auth.userData?.session?.user || {}
  );

  const style = getStyle(theme);
  const {
    data: reviews,
    isLoading,
    error,
  } = useGetReviewsByCookerIdQuery(cooker.user_id);
  const [addReview, { isLoading: isSubmitting }] = useAddReviewMutation();
  const [updateReview, { isLoading: isUpdating }] = useUpdateReviewMutation();

  const [showReviewForm, setShowReviewForm] = useState(false);

  // Check if the current user has already reviewed this cooker
  const existingReview = useMemo(() => {
    if (!reviews || !customerId) return null;
    return reviews.find((review) => review.customer_id === customerId);
  }, [reviews, customerId]);

  // Calculate real-time average rating and total reviews
  const { avgRating, totalReviews } = useMemo(() => {
    if (!reviews || reviews.length === 0) {
      return { avgRating: 0, totalReviews: 0 };
    }

    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    const avg = (total / reviews.length).toFixed(1);

    return {
      avgRating: avg,
      totalReviews: reviews.length,
    };
  }, [reviews]);

  const handleSubmitReview = async ({ rating, message }) => {
    try {
      if (existingReview) {
        // Update existing review
        const reviewData = {
          id: existingReview.id,
          rating: rating,
          comment: message,
        };

        const result = await updateReview(reviewData).unwrap();
        console.log("Review updated successfully:", result);
        showToast("Success", "Review updated successfully");
      } else {
        // Add new review
        const reviewData = {
          cooker_id: cooker.user_id,
          customer_id: customerId,
          rating: rating,
          comment: message,
        };

        const result = await addReview(reviewData).unwrap();
        console.log("Review submitted successfully:", result);
        showToast("Success", "Review added successfully");
      }
      setShowReviewForm(false);
    } catch (error) {
      console.error("Failed to submit review:", error);
      showToast("Error", error.message || "Failed to submit review");
    }
  };

  if (isLoading || isSubmitting || isUpdating)
    return <Loading visible={isLoading} />;

  return (
    <View style={style.container}>
      <AppText style={style.title}>Customer Reviews</AppText>
      <Divider />
      <View style={style.avgReviewsContainer}>
        <AppText style={style.avgReviewsValue}>
          {avgRating}
          <AppText style={{ fontWeight: 400, fontSize: 20 }}> / 5</AppText>
        </AppText>
        <AppText style={style.totalReviewsNumber}>
          {totalReviews} Reviews
        </AppText>
        <ReviewCounter reviews={reviews} totalReviews={totalReviews} />
        <TouchableOpacity
          style={style.addReviewBtn}
          activeOpacity={0.5}
          onPress={() => setShowReviewForm(true)}
        >
          <AppText style={style.addReviewTxt}>
            {existingReview ? "Update Review" : "Add a Review"}
          </AppText>
        </TouchableOpacity>
        <ReviewModal
          visible={showReviewForm}
          onClose={() => setShowReviewForm(false)}
          onConfirm={handleSubmitReview}
          onCancel={() => setShowReviewForm(false)}
          theme={theme}
          initialRating={existingReview?.rating}
          initialMessage={existingReview?.comment}
          isUpdate={!!existingReview}
        />
        <ReviewList reviews={reviews} />
      </View>
    </View>
  );
};

const getStyle = (theme) => {
  return StyleSheet.create({
    container: {
      width: "95%",
      marginHorizontal: "auto",
      backgroundColor: theme.bgThird,
      borderRadius: 16,
      paddingVertical: 16,
      paddingHorizontal: 16,
      marginVertical: 10,
      marginBottom: 50,
    },
    title: {
      fontSize: 24,
      fontWeight: "700",
      color: theme.textMain,
    },
    avgReviewsContainer: {
      alignItems: "center",
    },
    avgReviewsValue: {
      fontWeight: 600,
      fontSize: 40,
      color: theme.textMain,
    },
    totalReviewsNumber: {
      fontWeight: 300,
      fontSize: 18,
      color: theme.textSub,
    },
    addReviewBtn: {
      width: "100%",
      borderRadius: 16,
      borderWidth: 2,
      borderColor: theme.mainFixed,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 16,
      marginVertical: 20,
    },
    addReviewTxt: {
      textTransform: "capitalize",
      color: theme.mainFixed,
      fontWeight: 500,
      fontSize: 20,
    },
  });
};

export default CookerReview;
