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
