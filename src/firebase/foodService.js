import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { sampleFoods } from "../data/sampleFoods";
import { db } from "./config";

const collectionName = "foodItems";

function normalizeSnapshot(snapshot) {
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

function mergeFoodItems(firestoreItems) {
  const firestoreMap = new Map(
    firestoreItems.map((item) => [item.id, item])
  );
  const starterIds = new Set(sampleFoods.map((item) => item.id));

  const mergedStarterItems = sampleFoods.map((item) => ({
    ...item,
    ...(firestoreMap.get(item.id) || {}),
  }));

  const customFirestoreItems = firestoreItems.filter(
    (item) => !starterIds.has(item.id)
  );

  return [...mergedStarterItems, ...customFirestoreItems];
}

async function syncStarterFoodItems(existingItems = []) {
  try {
    const existingIds = new Set(existingItems.map((item) => item.id));
    const missingItems = sampleFoods.filter((item) => !existingIds.has(item.id));

    if (!missingItems.length) {
      return sampleFoods;
    }

    await Promise.all(
      missingItems.map((item) =>
        setDoc(doc(db, collectionName, item.id), {
          ...item,
        })
      )
    );

    return sampleFoods;
  } catch (error) {
    console.error("Could not seed starter food items in Firestore.", error);
    return sampleFoods;
  }
}

export async function loadFoodItems() {
  try {
    const snapshot = await getDocs(collection(db, collectionName));
    const firestoreItems = normalizeSnapshot(snapshot);

    await syncStarterFoodItems(firestoreItems);

    if (firestoreItems.length) {
      return {
        items: mergeFoodItems(firestoreItems),
        source: "firestore",
      };
    }

    const starterItems = await syncStarterFoodItems();

    return {
      items: starterItems,
      source: "starter",
    };
  } catch (error) {
    console.error("Could not load food items from Firestore.", error);

    return {
      items: sampleFoods,
      source: "starter",
    };
  }
}
