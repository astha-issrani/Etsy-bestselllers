// src/components/ShopHeader.jsx
import styles from "./ShopHeader.module.css";

export default function ShopHeader({ shopInfo, listingCount, onReset, isDemo }) {
  return (
    <>
      {/* ── Etsy-style sticky top navbar ── */}
      <nav className={styles.topNav}>

        <div className={styles.logoWrap}>
          <span className={styles.logo}>etsy</span>
          {shopInfo && (
            <div className={styles.shopPill}>
              {shopInfo.icon_url_fullxfull && (
                <img
                  src={shopInfo.icon_url_fullxfull}
                  alt={shopInfo.shop_name}
                  className={styles.avatar}
                />
              )}
              <span className={styles.shopName}>{shopInfo.shop_name}</span>
            </div>
          )}
        </div>

        {/* Decorative search bar */}
        <div className={styles.searchBar}>
          <input
            className={styles.searchInput}
            placeholder="Search for anything"
            readOnly
          />
          <div className={styles.searchBtn}>
            <span className={styles.searchIcon}>🔍</span>
          </div>
        </div>

        <div className={styles.navActions}>
          <button className={styles.resetBtn} onClick={onReset}>
            ← Back
          </button>
        </div>
      </nav>

      {/* ── Below-nav breadcrumb + title (like Etsy's section headers) ── */}
      <div className={styles.subHeader}>
        <h2 className={styles.pageTitle}>
          {isDemo ? "Demo — ArtisanCraftHouse Bestsellers" : `${shopInfo?.shop_name ?? ""} Bestsellers`}
        </h2>
        <p className={styles.pageMeta}>
          Showing <strong>{listingCount}</strong> products · sorted by most-favourited
        </p>
      </div>
      <hr className={styles.separator} />
    </>
  );
}
