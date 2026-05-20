// src/components/ProductCard.jsx
import { getListingImage, formatPrice } from "../utils/format";
import styles from "./ProductCard.module.css";

// Fake star ratings for demo realism (Etsy always shows stars)
const FAKE_STARS = [4.9, 4.8, 5.0, 4.7, 4.9, 4.8, 5.0, 4.9, 4.7, 4.8, 5.0, 4.9];
function renderStars(rating) {
  return "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));
}

export default function ProductCard({ listing, index }) {
  const imageUrl = getListingImage(listing);
  const price    = formatPrice(listing.price);
  const rating   = FAKE_STARS[index % FAKE_STARS.length];
  const reviews  = listing.num_favorers
    ? Math.floor(listing.num_favorers / 8)
    : Math.floor(Math.random() * 800 + 50);

  return (
    <a
      href={listing.url}
      target="_blank"
      rel="noreferrer"
      className={styles.card}
      style={{ animationDelay: `${Math.min(index * 35, 400)}ms` }}
    >
      {/* Image */}
      <div className={styles.imageWrap}>
        {imageUrl
          ? <img src={imageUrl} alt={listing.title} className={styles.image} loading="lazy" />
          : <div className={styles.placeholder}>No image</div>
        }

        {/* Bestseller badge — shown for top items */}
        {index < 8 && (
          <span className={styles.badge}>Bestseller</span>
        )}

        {/* Heart icon */}
        <span className={styles.heart}>🤍</span>
      </div>

      {/* Info */}
      <div className={styles.info}>
        {/* Star rating */}
        <div>
          <span className={styles.stars}>{renderStars(rating)}</span>
          <span className={styles.starsCount}>({reviews.toLocaleString()})</span>
        </div>

        <p className={styles.title}>{listing.title}</p>

        <p className={styles.shop}>
          {listing.shop_name ?? "ArtisanCraftHouse"}
        </p>

        <div className={styles.priceRow}>
          <span className={styles.price}>{price}</span>
          {listing.num_favorers > 0 && (
            <span className={styles.favorers}>
              ♥ {listing.num_favorers.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
