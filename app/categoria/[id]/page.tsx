"use client"

import { use } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ProductCard } from "@/components/store/product-card"
import { useProducts } from "@/lib/products-context"

export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { categories, getProductsByCategory } = useProducts()
  const category = categories.find((cat) => cat.id === id)
  const products = getProductsByCategory(id)

  if (!category) {
    notFound()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <span>/</span>
        <span className="text-foreground">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{category.name}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{category.description}</p>
        <p className="text-sm text-muted-foreground mt-2">{products.length} produtos</p>
      </div>

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground">Nenhum produto nesta categoria ainda.</p>
        </div>
      )}

      {/* Other Categories */}
      <section className="mt-20">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Outras Categorias</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {categories
            .filter((cat) => cat.id !== id)
            .map((cat) => (
              <Link
                key={cat.id}
                href={`/categoria/${cat.id}`}
                className="px-6 py-3 bg-secondary rounded-full text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {cat.name}
              </Link>
            ))}
        </div>
      </section>
    </div>
  )
}
