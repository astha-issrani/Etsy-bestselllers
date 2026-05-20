// src/components/ProductGrid.jsx
import ProductCard from "./ProductCard";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({ listings }) {
  if (!listings.length) return null;
  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {listings.map((listing, idx) => (
          <ProductCard key={listing.listing_id} listing={listing} index={idx} />
        ))}
      </div>
    </div>
  );
}
