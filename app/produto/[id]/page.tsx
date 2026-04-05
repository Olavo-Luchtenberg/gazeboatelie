"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ShoppingBag, Truck, Shield, ArrowLeft, Minus, Plus, Heart } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useProducts } from "@/lib/products-context"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/store/product-card"
import { toast } from "sonner"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { getProductById, getProductsByCategory, categories } = useProducts()
  const product = getProductById(id)
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    notFound()
  }

  const categoryName = categories.find((c) => c.id === product.category)?.name ?? product.category

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    toast.success(`${product.name} adicionado ao carrinho!`, {
      description: `Quantidade: ${quantity}`,
      action: {
        label: "Ver carrinho",
        onClick: () => (window.location.href = "/carrinho"),
      },
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <span>/</span>
        <Link
          href={`/categoria/${product.category}`}
          className="hover:text-foreground transition-colors"
        >
          {categoryName}
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      {/* Back button mobile */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 md:hidden"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar
      </Link>

      {/* Product Details */}
      <div className="grid md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="relative aspect-square rounded-lg overflow-hidden bg-secondary">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">
            {categoryName}
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{product.name}</h1>
          <p className="text-3xl font-bold text-primary mb-2">
            {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(product.price)}
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            ou 3x de{" "}
            {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(product.price / 3)}{" "}
            sem juros
          </p>

          <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-medium text-foreground">Quantidade:</span>
            <div className="flex items-center border border-border rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 hover:bg-secondary transition-colors"
                aria-label="Diminuir quantidade"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 hover:bg-secondary transition-colors"
                aria-label="Aumentar quantidade"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mb-8">
            <Button onClick={handleAddToCart} size="lg" className="flex-1 gap-2">
              <ShoppingBag className="w-5 h-5" />
              Adicionar ao Carrinho
            </Button>
            <Button variant="outline" size="lg" className="px-4">
              <Heart className="w-5 h-5" />
            </Button>
          </div>

          {/* Features */}
          <div className="space-y-4 border-t border-border pt-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Frete Grátis</h3>
                <p className="text-sm text-muted-foreground">Para compras acima de R$ 299,00</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Garantia de Qualidade</h3>
                <p className="text-sm text-muted-foreground">7 dias para troca ou devolução</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-foreground mb-8">Produtos Relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
