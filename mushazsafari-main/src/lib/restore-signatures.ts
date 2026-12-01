import { collection, doc, getDocs, query, serverTimestamp, where, writeBatch, type Firestore } from "firebase/firestore";
import { TOURS } from "@/lib/tours";

/**
 * Brings the live itineraries collection in line with the signature registry.
 *
 * Slugs that are missing get created from the master row. Slugs that already
 * exist keep their edited copy and only the card image is refreshed: the seeder
 * used to insert and never update, so a re-encoded or re-picked image could
 * never reach the storefront without someone editing each row by hand.
 */
export async function restoreSignatures(db: Firestore) {
  const batch = writeBatch(db);
  let added = 0;
  let refreshed = 0;

  for (const master of TOURS) {
    const existingSnap = await getDocs(
      query(collection(db, "itineraries"), where("slug", "==", master.slug)),
    );

    if (existingSnap.empty) {
      batch.set(doc(collection(db, "itineraries")), {
        ...master,
        status: "active",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      added++;
      continue;
    }

    for (const existing of existingSnap.docs) {
      if (existing.data().featuredImage === master.featuredImage) continue;
      batch.update(existing.ref, {
        featuredImage: master.featuredImage,
        updatedAt: serverTimestamp(),
      });
      refreshed++;
    }
  }

  if (added + refreshed > 0) await batch.commit();
  return { added, refreshed };
}
