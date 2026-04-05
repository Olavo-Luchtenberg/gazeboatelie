"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Search } from "lucide-react"
import { ProductCard } from "@/components/store/product-card"
import { products, categories } from "@/lib/products"
import { Suspense } from "react"

function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground transition-colors">
          Início
        </Link>
        <span>/</span>
        <span className="text-foreground">Busca</span>
      </nav>

      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Search className="w-8 h-8 text-primary" />
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">Resultados da Busca</h1>
        </div>
        {query && (
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {filteredProducts.length} resultado{filteredProducts.length !== 1 ? "s" : ""} para{" "}
            <span className="font-semibold text-foreground">&quot;{query}&quot;</span>
          </p>
        )}
      </div>

      {/* Results */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-4">Nenhum produto encontrado</h2>
          <p className="text-muted-foreground mb-8">
            Não encontramos produtos para &quot;{query}&quot;. Tente buscar por outro termo.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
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
        </div>
      )}

      {/* Browse Categories */}
      {filteredProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Explorar Categorias
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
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
        </section>
      )}
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  )
}
