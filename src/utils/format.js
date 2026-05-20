// src/utils/format.js

/**
 * Format Etsy price object { amount, divisor, currency_code } to a readable string.
 */
export function formatPrice(price) {
  if (!price) return "";
  const value = price.amount / price.divisor;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: price.currency_code || "USD",
  }).format(value);
}

/**
 * Pick the best available image URL from a listing.
 */
export function getListingImage(listing) {
  const img =
    listing.main_image ||
    (listing.images && listing.images[0]);
  if (!img) return null;
  return img.url_570xN || img.url_fullxfull || img.url_75x75 || null;
}

/**
 * Truncate a string to maxLen characters.
 */
export function truncate(str, maxLen = 60) {
  if (!str) return "";
  return str.length > maxLen ? str.slice(0, maxLen - 1) + "…" : str;
}
