"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface Package {
  id: string | number;
  title: string;
  image: string;
  price: string;
  duration: string;
  rating: number;
  type?: string;
}

interface WishlistContextType {
  wishlist: Package[];
  addToWishlist: (pkg: Package) => void;
  removeFromWishlist: (id: string | number) => void;
  isInWishlist: (id: string | number) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<Package[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("gg-wishlist");
    if (saved) {
      try {
        setWishlist(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse wishlist", e);
      }
    }
  }, []);

  // Save to localStorage when wishlist changes
  useEffect(() => {
    localStorage.setItem("gg-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (pkg: Package) => {
    if (!wishlist.find((p) => p.id === pkg.id)) {
      setWishlist((prev) => [...prev, pkg]);
    }
  };

  const removeFromWishlist = (id: string | number) => {
    setWishlist((prev) => prev.filter((p) => p.id !== id));
  };

  const isInWishlist = (id: string | number) => {
    return !!wishlist.find((p) => p.id === id);
  };

  return (
    <WishlistContext.Provider value={{ wishlist, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
