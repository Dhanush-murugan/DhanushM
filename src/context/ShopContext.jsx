import { createContext, useContext, useEffect, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { loadFoodItems } from "../firebase/foodService";

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [foods, setFoods] = useState([]);
  const [isLoadingFoods, setIsLoadingFoods] = useState(true);
  const [foodSource, setFoodSource] = useState("firestore");

  const [cartItems, setCartItems] = useLocalStorage("dhanushspices-cart", {});
  const [favoriteIds, setFavoriteIds] = useLocalStorage(
    "dhanushspices-favorites",
    []
  );
  const [ratings, setRatings] = useLocalStorage("dhanushspices-ratings", {});
  const [orders, setOrders] = useLocalStorage("dhanushspices-orders", []);

  useEffect(() => {
    let isMounted = true;

    async function fetchFoods() {
      setIsLoadingFoods(true);
      const response = await loadFoodItems();

      if (isMounted) {
        setFoods(response.items);
        setFoodSource(response.source);
        setIsLoadingFoods(false);
      }
    }

    fetchFoods();

    return () => {
      isMounted = false;
    };
  }, []);

  function addToCart(foodId) {
    setCartItems((currentItems) => ({
      ...currentItems,
      [foodId]: (currentItems[foodId] || 0) + 1,
    }));
  }

  function decreaseQuantity(foodId) {
    setCartItems((currentItems) => {
      if (!currentItems[foodId]) {
        return currentItems;
      }

      const nextItems = {
        ...currentItems,
      };

      if (nextItems[foodId] <= 1) {
        delete nextItems[foodId];
        return nextItems;
      }

      nextItems[foodId] -= 1;
      return nextItems;
    });
  }

  function removeFromCart(foodId) {
    setCartItems((currentItems) => {
      const nextItems = {
        ...currentItems,
      };

      delete nextItems[foodId];
      return nextItems;
    });
  }

  function clearCart() {
    setCartItems({});
  }

  function toggleFavorite(foodId) {
    setFavoriteIds((currentFavorites) =>
      currentFavorites.includes(foodId)
        ? currentFavorites.filter((itemId) => itemId !== foodId)
        : [...currentFavorites, foodId]
    );
  }

  function setFoodRating(foodId, rating) {
    setRatings((currentRatings) => ({
      ...currentRatings,
      [foodId]: rating,
    }));
  }

  function addOrder(order) {
    setOrders((currentOrders) => [order, ...currentOrders].slice(0, 10));
  }

  const cartList = foods
    .filter((food) => cartItems[food.id])
    .map((food) => ({
      ...food,
      quantity: cartItems[food.id],
      userRating: ratings[food.id],
    }));

  const favoriteFoods = foods.filter((food) => favoriteIds.includes(food.id));
  const cartCount = Object.values(cartItems).reduce(
    (sum, quantity) => sum + quantity,
    0
  );
  const subtotal = cartList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = cartList.length ? 49 : 0;
  const tax = cartList.length ? subtotal * 0.05 : 0;
  const total = subtotal + deliveryFee + tax;

  return (
    <ShopContext.Provider
      value={{
        foods,
        isLoadingFoods,
        foodSource,
        cartItems,
        cartList,
        cartCount,
        subtotal,
        tax,
        deliveryFee,
        total,
        favoriteIds,
        favoriteFoods,
        ratings,
        orders,
        addOrder,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        toggleFavorite,
        setFoodRating,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside ShopProvider.");
  }

  return context;
}
