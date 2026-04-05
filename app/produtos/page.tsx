"use client"

import Link from "next/link"
import { ProductCard } from "@/components/store/product-card"
import { useProducts } from "@/lib/products-context"

export default function ProductsPage() {
  const { products, categories } = useProducts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <span>/</span>
        <span className="text-foreground">Todos os Produtos</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Todos os Produtos</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore nossa coleção completa de artesanato brasileiro
        </p>
        <p className="text-sm text-muted-foreground mt-2">{products.length} produtos</p>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <Link
          href="/produtos"
          className="px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium"
        >
          Todos
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categoria/${category.id}`}
            className="px-6 py-3 bg-secondary rounded-full text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            {category.name}
          </Link>
        ))}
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
          <p className="text-muted-foreground">Nenhum produto cadastrado ainda.</p>
        </div>
      )}
    </div>
  )
}
