// src/services/etsyApi.js
// All Etsy Open API v3 calls live here.

const BASE_URL = "https://openapi.etsy.com/v3/application";

/**
 * Fetch active listings for a shop, sorted by number of favorers descending.
 * @param {string} apiKey   - Your Etsy API keystring
 * @param {string} shopId   - Etsy shop ID or shop name
 * @param {number} limit    - How many listings to return (max 100)
 * @returns {Promise<Object>} Etsy API response { count, results[] }
 */
export async function fetchBestsellingListings(apiKey, shopId, limit = 24) {
  const params = new URLSearchParams({
    state: "active",
    sort_on: "num_favorers",
    sort_order: "desc",
    limit: String(limit),
    includes: "Images,MainImage",
  });

  const url = `${BASE_URL}/shops/${shopId}/listings/active?${params}`;

  const res = await fetch(url, {
    headers: {
      "x-api-key": apiKey,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `API error ${res.status}`);
  }

  return res.json();
}

/**
 * Fetch basic shop info (name, icon, listing count).
 * @param {string} apiKey
 * @param {string} shopId
 * @returns {Promise<Object>} Etsy Shop resource
 */
export async function fetchShopInfo(apiKey, shopId) {
  const url = `${BASE_URL}/shops/${shopId}`;

  const res = await fetch(url, {
    headers: {
      "x-api-key": apiKey,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `API error ${res.status}`);
  }

  return res.json();
}
