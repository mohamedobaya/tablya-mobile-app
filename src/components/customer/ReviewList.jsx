import { View, Text } from "react-native";
import React, { useMemo } from "react";
import ReviewCard from "./ReviewCard";

const ReviewList = ({ reviews }) => {
  // Sort reviews by updated_at in descending order (most recent first)
  const sortedReviews = useMemo(() => {
    if (!reviews || reviews.length === 0) return [];

    return [...reviews].sort((a, b) => {
      const dateA = new Date(a.updated_at || a.created_at);
      const dateB = new Date(b.updated_at || b.created_at);
      return dateB - dateA; // Descending order (newest first)
    });
  }, [reviews]);

  return (
    <View style={{ width: "100%" }}>
      {sortedReviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </View>
  );
};

export default ReviewList;
