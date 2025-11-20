import { View } from "react-native";
import { getReviewsCounts } from "../../../lib/helper/reviews";
import ReviewBar from "./ReviewBar";

const ReviewCounter = ({ reviews, totalReviews }) => {
  const reviewCounts = getReviewsCounts(reviews);

  return (
    <View style={{ marginVertical: 10 }}>
      {[5, 4, 3, 2, 1].map((rating) => (
        <ReviewBar
          key={rating}
          rating={rating}
          percentage={reviewCounts[rating] / totalReviews || 0}
          reviewsNumber={reviewCounts[rating] || 0}
        />
      ))}
    </View>
  );
};

export default ReviewCounter;
