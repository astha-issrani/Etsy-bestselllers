// src/App.jsx
// Root component: orchestrates pages/views.

import { useState } from "react";
import { useEtsyListings } from "./hooks/useEtsyListings";

import ApiKeyForm      from "./components/ApiKeyForm";
import ShopHeader      from "./components/ShopHeader";
import ProductGrid     from "./components/ProductGrid";
import LoadingSkeleton from "./components/LoadingSkeleton";
import ErrorBanner     from "./components/ErrorBanner";

import "./App.css";

export default function App() {
  const { listings, shopInfo, loading, error, isDemo, fetchAll } = useEtsyListings();
  const [submitted, setSubmitted] = useState(false);

  // Real API submit
  function handleSubmit(apiKey, shopId, limit) {
    setSubmitted(true);
    fetchAll(apiKey, shopId, limit);
  }

  // Demo mode — pass the magic string "DEMO" as the apiKey
  function handleDemo(limit) {
    setSubmitted(true);
    fetchAll("DEMO", "", limit);
  }

  function handleReset() {
    setSubmitted(false);
  }

  // ── Entry screen ──────────────────────────────────────────────────────────
  if (!submitted) {
    return (
      <ApiKeyForm
        onSubmit={handleSubmit}
        onDemo={handleDemo}
        loading={loading}
      />
    );
  }

  // ── Results screen ────────────────────────────────────────────────────────
  return (
    <div className="app">
      {/* Demo mode ribbon */}
      {isDemo && !loading && (
        <div className="demoBanner">
          ✦ Demo Mode — showing sample data. Connect your Etsy API key to see real products.
        </div>
      )}

      {shopInfo && (
        <ShopHeader
          shopInfo={shopInfo}
          listingCount={listings.length}
          onReset={handleReset}
          isDemo={isDemo}
        />
      )}

      {loading && !shopInfo && (
        <div className="loadingHeader">
          <div className="pulse" style={{ width: 180, height: 24 }} />
          <div className="pulse" style={{ width: 120, height: 14 }} />
        </div>
      )}

      {error && <ErrorBanner message={error} onDismiss={handleReset} />}

      {loading && <LoadingSkeleton count={12} />}

      {!loading && !error && <ProductGrid listings={listings} />}

      {!loading && !error && listings.length === 0 && submitted && (
        <p className="empty">No active listings found for this shop.</p>
      )}
    </div>
  );
}
