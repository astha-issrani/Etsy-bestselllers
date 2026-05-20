// src/components/ApiKeyForm.jsx
import { useState } from "react";
import styles from "./ApiKeyForm.module.css";

export default function ApiKeyForm({ onSubmit, onDemo, loading }) {
  const [apiKey, setApiKey]   = useState("");
  const [shopId, setShopId]   = useState("");
  const [limit,  setLimit]    = useState(12);

  function handleSubmit(e) {
    e.preventDefault();
    if (!apiKey.trim() || !shopId.trim()) return;
    onSubmit(apiKey.trim(), shopId.trim(), limit);
  }

  return (
    <div className={styles.wrapper}>

      {/* ── Etsy-style top navbar ── */}
      <nav className={styles.navbar}>
        <span className={styles.logo}>etsy</span>
        <div className={styles.navRight}>
          <a
            href="https://www.etsy.com/developers/your-apps"
            target="_blank"
            rel="noreferrer"
            className={styles.navLink}
          >
            Get API Key
          </a>
        </div>
      </nav>

      {/* ── Main content ── */}
      <div className={styles.hero}>
        <div className={styles.card}>
          <h1 className={styles.heading}>Bestseller Showcase</h1>
          <p className={styles.subheading}>
            Preview your most-loved Etsy products — or connect your shop with an API key.
          </p>

          {/* Primary CTA — Demo */}
          <button
            className={styles.demoButton}
            onClick={() => onDemo(limit)}
            disabled={loading}
            type="button"
          >
            {loading
              ? <span className={styles.spinner} />
              : "Try Demo — No API Key Needed"}
          </button>

          <div className={styles.divider}><span>or sign in with your shop</span></div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label}>Etsy API Key</label>
              <input
                className={styles.input}
                type="text"
                placeholder="Paste your API keystring here"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Shop ID or Shop Name</label>
              <input
                className={styles.input}
                type="text"
                placeholder="e.g. MyEtsyShop or 12345678"
                value={shopId}
                onChange={(e) => setShopId(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>
                Products to show
                <span className={styles.limitValue}>{limit}</span>
              </label>
              <input
                className={styles.range}
                type="range"
                min={4} max={100} step={4}
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
              />
            </div>

            <button
              className={styles.button}
              type="submit"
              disabled={loading || !apiKey.trim() || !shopId.trim()}
            >
              {loading ? <span className={styles.spinner} style={{borderTopColor:"#222"}} /> : "Fetch My Bestsellers"}
            </button>
          </form>

          <p className={styles.hint}>
            Don't have a key?{" "}
            <a
              href="https://www.etsy.com/developers/your-apps"
              target="_blank"
              rel="noreferrer"
              className={styles.link}
            >
              Register free at etsy.com/developers
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
