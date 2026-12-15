// ============================================================================
// FILE: src/data/api.js
// PURPOSE: Fetches the Daily Motivation quote.
//          - Uses a timestamp (cache-buster) so the phone/browser doesn't reuse old responses
//          - Tries ZenQuotes first, then DummyJSON
//          - Guarantees a DIFFERENT quote on every Refresh (even when offline)
// ============================================================================

const FALLBACK_QUOTES = [
  { text: "Small steps every day add up to big results.", author: "Unknown" },
  { text: "Consistency beats intensity.", author: "Unknown" },
  { text: "Progress, not perfection.", author: "Unknown" },
  {
    text: "Kakapoy mag BSIT pero kaya mo 'to!",
    author: "Russell",
  },
  {
    text: "Nawa'y mapasar kan Sir Yuriiii!!!!!",
    author: "Amon Group",
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
  },
  {
    text: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln",
  },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  {
    text: "It always seems impossible until it is done.",
    author: "Nelson Mandela",
  },
  {
    text: "You do not rise to the level of your goals. You fall to the level of your systems.",
    author: "James Clear",
  },
  {
    text: "Motivation gets you started. Habit keeps you going.",
    author: "Jim Ryun",
  },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  {
    text: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
  },
];

// Tracks the last quote shown so we never return the exact same text twice in a row
let lastQuoteText = "";
let fallbackCursor = 0;

// Cycles through the local fallback list so offline quotes always change
function nextFallbackQuote() {
  const quote = FALLBACK_QUOTES[fallbackCursor % FALLBACK_QUOTES.length];
  fallbackCursor += 1;
  return quote;
}

// Helper: fetch with a 6-second timeout so the UI never hangs
async function fetchWithTimeout(url, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    clearTimeout(timer);
    throw error;
  }
}

export async function fetchDailyQuote() {
  const cacheBuster = Date.now();

  // --- Attempt 1: ZenQuotes ---
  try {
    const data = await fetchWithTimeout(
      `https://zenquotes.io/api/random?t=${cacheBuster}`,
    );

    if (Array.isArray(data) && data[0] && data[0].q) {
      const quoteText = data[0].q;

      // If ZenQuotes repeats the same quote, try the next API instead
      if (quoteText !== lastQuoteText) {
        lastQuoteText = quoteText;
        return {
          text: quoteText,
          author: data[0].a || "Unknown",
          offline: false,
        };
      }
    }
  } catch (error) {
    // Ignore and try next source
  }

  // --- Attempt 2: DummyJSON Quotes ---
  try {
    const data = await fetchWithTimeout(
      `https://dummyjson.com/quotes/random?t=${cacheBuster}`,
    );

    if (data && data.quote) {
      const quoteText = data.quote;

      if (quoteText !== lastQuoteText) {
        lastQuoteText = quoteText;
        return {
          text: quoteText,
          author: data.author || "Unknown",
          offline: false,
        };
      }
    }
  } catch (error) {
    // Ignore and use local fallback
  }

  // --- Attempt 3: Local fallback (offline) ---
  let fallback = nextFallbackQuote();
  let safety = 0;

  // Ensure the fallback is never identical to the previous quote
  while (fallback.text === lastQuoteText && safety < FALLBACK_QUOTES.length) {
    fallback = nextFallbackQuote();
    safety += 1;
  }

  lastQuoteText = fallback.text;

  return {
    text: fallback.text,
    author: fallback.author,
    offline: true,
  };
}
