"use client";

import { usePopularViewed } from "@/lib/commerce-engine";
import Image from "next/image";
import Link from "next/link";
import styles from "./popular-viewed.module.css";

export default function PopularViewed() {
  const { state, methods } = usePopularViewed();

  // Handle loading state
  if (state.isLoading) {
    return (
      <div className={styles.carousel}>
        <h3 className={styles.headline}>Popular Products</h3>
        <div className={styles.carouselContainer}>
          {[...Array(5)].map((_, i) => (
            <div key={i} className={styles.productCard}>
              <div className={styles.skeleton} style={{ height: "200px", marginBottom: "0.75rem" }} />
              <div className={styles.skeleton} style={{ height: "2.8rem", marginBottom: "0.5rem" }} />
              <div className={styles.skeleton} style={{ height: "1.125rem", width: "60%", margin: "0 auto" }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Handle empty state
  if (!state.products || state.products.length === 0) {
    return null;
  }

  return (
    <div className={styles.carousel}>
      <h3 className={styles.headline}>Popular Products</h3>
      <div className={styles.carouselContainer}>
        {state.products.map((product) => (
          <Link
            key={product.permanentid}
            href={`/product?id=${product.ec_product_id}&name=${product.ec_name}&price=${product.ec_price}`}
            className={styles.productCard}
            onClick={() => {
              methods?.interactiveProduct({ options: { product } }).select();
            }}
          >
            <Image
              src={product.ec_images?.[0] || "/placeholder.png"}
              alt={product.ec_name || "Product"}
              width={200}
              height={200}
              className={styles.productImage}
            />
            <div className={styles.productName}>{product.ec_name}</div>
            <div className={styles.productPrice}>${product.ec_price}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
