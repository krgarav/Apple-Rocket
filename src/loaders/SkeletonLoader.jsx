import React from "react";
import styles from "./Skeleton.module.css";

const SkeletonLoader = ({ asTable = false }) => {
  if (asTable) {
    return (
      <>
        {[...Array(10)].map((_, i) => (
          <tr key={i}>
            {[...Array(5)].map((_, j) => (
              <td key={j}>
                <div className={styles.skeletonCell}></div>
              </td>
            ))}
          </tr>
        ))}
      </>
    );
  }

  // fallback (non-table mode)
  return (
    <div className={styles.skeletonContainer}>
      {[...Array(5)].map((_, i) => (
        <div key={i} className={styles.skeletonRow}>
          <div className={styles.skeletonCell}></div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
