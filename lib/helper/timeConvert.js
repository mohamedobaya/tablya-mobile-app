export const convertTo12Hour = (timeString) => {
  if (!timeString) return "";

  // Split the time string and get hours and minutes
  const [hours, minutes] = timeString.split(":").map(Number);

  // Determine AM or PM
  const period = hours >= 12 ? "PM" : "AM";

  // Convert hours to 12-hour format
  const hours12 = hours % 12 || 12; // 0 becomes 12

  // Format with leading zero for minutes if needed
  const formattedMinutes = minutes.toString().padStart(2, "0");

  return `${hours12.toString().padStart(2, "0")}:${formattedMinutes} ${period}`;
};

export const convertTime = (dateInput) => {
  const date = new Date(dateInput);
  const now = new Date();

  // Check if the date is today
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  // Format time
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12; // Convert 0 → 12, 13 → 1

  const timeStr = `${hours}:${minutes} ${ampm}`;

  if (isToday) {
    return `Today, ${timeStr}`;
  } else {
    // Format: Day Month
    const day = date.getDate();
    const month = date.toLocaleString("en-US", { month: "long" });
    return `${day} ${month}, ${timeStr}`;
  }
};

export const formatDate = (timestamp) => {
  const date = new Date(timestamp);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const year = date.getFullYear();

  return `${day}/ ${month}/ ${year}`;
};

export const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
};

/**
 * Converts a timestamp (in milliseconds) to ISO 8601 format with timezone
 * @param {number} timestamp - Unix timestamp in milliseconds (e.g., 1763823263504)
 * @returns {string} - ISO 8601 formatted date string (e.g., "2025-11-13T15:37:22.506293+00:00")
 */
export const convertTimestampToISO = (timestamp) => {
  // Create a Date object from the timestamp
  const date = new Date(timestamp);

  // Get ISO string and format it
  const isoString = date.toISOString();

  // Convert from "2025-11-13T15:37:22.506Z" to "2025-11-13T15:37:22.506293+00:00"
  // Replace 'Z' with '+00:00' to match your format
  const formattedDate = isoString.replace("Z", "+00:00");

  return formattedDate;
};

/**
 * Alternative: Convert timestamp to ISO format with custom timezone
 * @param {number} timestamp - Unix timestamp in milliseconds
 * @param {string} timezone - Timezone offset (e.g., '+00:00', '+02:00', '-05:00')
 * @returns {string} - ISO 8601 formatted date string with specified timezone
 */
export const convertTimestampToISOWithTimezone = (
  timestamp,
  timezone = "+00:00"
) => {
  const date = new Date(timestamp);

  // Get date components
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  const hours = String(date.getUTCHours()).padStart(2, "0");
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  const seconds = String(date.getUTCSeconds()).padStart(2, "0");
  const milliseconds = String(date.getUTCMilliseconds()).padStart(3, "0");

  // Construct the ISO string with microseconds (add 000 to milliseconds)
  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}.${milliseconds}000${timezone}`;
};

// Usage examples:
// const timestamp = 1763823263504;
// console.log(convertTimestampToISO(timestamp));
// Output: "2025-11-13T15:37:43.504+00:00"

// console.log(convertTimestampToISOWithTimezone(timestamp, '+02:00'));
// Output: "2025-11-13T15:37:43.504000+02:00"
/**
 * Get the difference between two dates in hours
 * @param {string|Date} date1 - First date (ISO string or Date object)
 * @param {string|Date} date2 - Second date (ISO string or Date object)
 * @returns {number} - Difference in hours (can be negative)
 */
export const getHoursDifference = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  const differenceMs = d2.getTime() - d1.getTime();
  const differenceHours = differenceMs / (1000 * 60 * 60);

  return differenceHours;
};
