"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { products as initialProducts, categories } from "@/lib/products"
import type { Product } from "@/lib/cart-context"

export { categories }

interface ProductsContextType {
  products: Product[]
  categories: typeof categories
  addProduct: (product: Omit<Product, "id">) => void
  deleteProduct: (id: string) => void
  updateProduct: (id: string, product: Omit<Product, "id">) => void
  getProductById: (id: string) => Product | undefined
  getProductsByCategory: (categoryId: string) => Product[]
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined)

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem("gazebo_products")
    if (saved) {
      setProducts(JSON.parse(saved))
    } else {
      setProducts(initialProducts)
    }
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("gazebo_products", JSON.stringify(products))
    }
  }, [products, loaded])

  const addProduct = (product: Omit<Product, "id">) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
    }
    setProducts((prev) => [...prev, newProduct])
  }

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const updateProduct = (id: string, product: Omit<Product, "id">) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...product, id } : p)))
  }

  const getProductById = (id: string) => products.find((p) => p.id === id)

  const getProductsByCategory = (categoryId: string) =>
    products.filter((p) => p.category === categoryId)

  return (
    <ProductsContext.Provider
      value={{
        products,
        categories,
        addProduct,
        deleteProduct,
        updateProduct,
        getProductById,
        getProductsByCategory,
      }}
    >
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const context = useContext(ProductsContext)
  if (!context) throw new Error("useProducts must be used within a ProductsProvider")
  return context
}
