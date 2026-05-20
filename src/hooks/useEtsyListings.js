// src/hooks/useEtsyListings.js
// Encapsulates fetch state for bestselling listings + shop info.
// Pass apiKey = "DEMO" to load mock data without any real credentials.

import { useState, useCallback } from "react";
import { fetchBestsellingListings, fetchShopInfo } from "../services/etsyApi";
import { MOCK_LISTINGS, MOCK_SHOP } from "../services/mockData";

/**
 * Returns { listings, shopInfo, loading, error, isDemo, fetchAll }
 * Call fetchAll("DEMO", "", limit) to load mock data.
 * Call fetchAll(apiKey, shopId, limit) to load real Etsy data.
 */
export function useEtsyListings() {
  const [listings, setListings] = useState([]);
  const [shopInfo, setShopInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDemo, setIsDemo] = useState(false);

  const fetchAll = useCallback(async (apiKey, shopId, limit) => {
    setLoading(true);
    setError(null);
    setListings([]);
    setShopInfo(null);

    // ── Demo mode: simulate a short network delay then return mock data ──
    if (apiKey === "DEMO") {
      setIsDemo(true);
      await new Promise((r) => setTimeout(r, 1200)); // fake loading feel
      setShopInfo(MOCK_SHOP);
      setListings(MOCK_LISTINGS.slice(0, limit));
      setLoading(false);
      return;
    }

    // ── Real API mode ─────────────────────────────────────────────────────
    setIsDemo(false);
    try {
      const [shopData, listingData] = await Promise.all([
        fetchShopInfo(apiKey, shopId),
        fetchBestsellingListings(apiKey, shopId, limit),
      ]);
      setShopInfo(shopData);
      setListings(listingData.results || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { listings, shopInfo, loading, error, isDemo, fetchAll };
}
