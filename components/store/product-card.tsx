"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useCart, type Product } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { getCategoryName } from "@/lib/products"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  return (
    <div className="group">
      <Link href={`/produto/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary mb-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">
            {getCategoryName(product.category)}
          </p>
          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-lg font-semibold text-foreground">
            {new Intl.NumberFormat("pt-BR", {
              style: "currency",
              currency: "BRL",
            }).format(product.price)}
          </p>
        </div>
      </Link>
      <Button
        onClick={() => addToCart(product)}
        variant="outline"
        className="w-full mt-3 gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ShoppingBag className="w-4 h-4" />
        Adicionar
      </Button>
    </div>
  )
}
