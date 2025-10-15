import React, { useState, useEffect } from "react";
import styles from "./ViewProduct.module.css";

export default function ViewProduct({ product }) {
  const [isLoading, setIsLoading] = useState(true);
console.log(product)
  useEffect(() => {
    const img = new Image();
    img.src = product.image;
    if (img.complete) {
      setIsLoading(false);
    }
  }, [product.image]);

  if (!product) return null;

  return (
    <div className={styles.container}>
      <div className={styles.imageWrapper}>
        {isLoading && <div className={styles.skeleton}></div>}
        <img
          src={product.image}
          alt={product.title}
          className={`${styles.image} ${isLoading ? styles.hidden : ""}`}
          onLoad={() => setIsLoading(false)}
          loading="lazy"
        />
      </div>

      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.description}>{product.description}</p>

      <div className={styles.meta}>
        <span className={styles.price}>💰 ₹{product.price}</span>
        <span className={styles.rating}>
          ⭐ {product?.rating?.rate || 0} ({product?.rating?.count || 0}
          reviews)
        </span>
      </div>

      <p className={styles.category}>Category: {product.category}</p>
    </div>
  );
}
