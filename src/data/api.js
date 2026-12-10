// Simple API file separated from the UI components.
// Fetches a random motivational quote from a free public API.

import AsyncStorage from "@react-native-async-storage/async-storage";

const QUOTE_API_URL = "https://dummyjson.com/quotes/random";
const SAVED_QUOTE_KEY = "saved_daily_quote";

// Built-in backup quote used if the user is offline and has no saved quote yet.
export const FALLBACK_QUOTE = {
  quote:
    "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
  author: "Will Durant",
};

// Fetches a fresh quote from the internet using fetch().
// Also saves the quote to AsyncStorage so it still works when offline.
export async function fetchDailyQuote() {
  const response = await fetch(QUOTE_API_URL);

  if (!response.ok) {
    throw new Error("Could not load quote from server.");
  }

  const data = await response.json();

  const quoteObject = {
    quote: data.quote,
    author: data.author || "Unknown",
  };

  // Save the latest quote for offline use.
  try {
    await AsyncStorage.setItem(SAVED_QUOTE_KEY, JSON.stringify(quoteObject));
  } catch (error) {
    console.log("Could not cache quote:", error);
  }

  return quoteObject;
}

// Loads the last saved quote from AsyncStorage when the device is offline.
export async function getOfflineQuote() {
  try {
    const savedText = await AsyncStorage.getItem(SAVED_QUOTE_KEY);
    if (savedText !== null) {
      return JSON.parse(savedText);
    }
  } catch (error) {
    console.log("Could not read cached quote:", error);
  }

  return FALLBACK_QUOTE;
}
