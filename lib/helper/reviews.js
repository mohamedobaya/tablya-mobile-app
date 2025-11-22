import { GoogleGenerativeAI } from "@google/generative-ai";
import Constants from "expo-constants";

export const getReviewsCounts = (reviews) => {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

  reviews.forEach((review) => {
    if (review.rating >= 1 && review.rating <= 5) {
      counts[review.rating]++;
    }
  });

  return counts;
};

export const checkTextSensitivity = async (text) => {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing EXPO_PUBLIC_GEMINI_API_KEY in environment.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    safetySettings: [
      {
        category: "HARM_CATEGORY_HARASSMENT",
        threshold: "BLOCK_NONE",
      },
      {
        category: "HARM_CATEGORY_HATE_SPEECH",
        threshold: "BLOCK_NONE",
      },
      {
        category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
        threshold: "BLOCK_NONE",
      },
      {
        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
        threshold: "BLOCK_NONE",
      },
    ],
  });

  const prompt = `Evaluate if this review text is appropriate for a food delivery platform. Reply with only "SAFE" if the text is respectful and appropriate, or "UNSAFE" if it contains profanity, hate speech, threats, or highly offensive language.\n\nReview text: ${text}`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;

    // Check if response was blocked
    if (!response || response.promptFeedback?.blockReason) {
      // If blocked, treat as potentially sensitive
      return true;
    }

    const responseText = response.text().trim().toUpperCase();
    return responseText.includes("UNSAFE");
  } catch (error) {
    // If API call fails or is blocked, allow the review (fail open)
    console.error("Gemini API error:", error);
    return false;
  }
};
