"use client"

import Link from "next/link"
import { Package, TrendingUp, ShoppingBag, ArrowRight } from "lucide-react"
import { useProducts } from "@/lib/products-context"
import { Button } from "@/components/ui/button"

export default function AdminDashboardPage() {
  const { products, categories } = useProducts()

  const stats = [
    {
      label: "Total de Produtos",
      value: products.length,
      icon: Package,
    },
    {
      label: "Categorias",
      value: categories.length,
      icon: ShoppingBag,
    },
    {
      label: "Produto mais caro",
      value: products.length
        ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
            Math.max(...products.map((p) => p.price))
          )
        : "—",
      icon: TrendingUp,
    },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Painel</h1>
        <p className="text-muted-foreground text-sm mt-1">Bem-vindo de volta, Gazebo Atelie</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-background rounded-xl border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          )
        })}
      </div>

      {/* Quick actions */}
      <div className="bg-background rounded-xl border border-border p-6">
        <h2 className="font-semibold text-foreground mb-4">Ações Rápidas</h2>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/admin/produtos">
              <Package className="w-4 h-4 mr-2" />
              Gerenciar Produtos
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Ver Loja</Link>
          </Button>
        </div>
      </div>

      {/* Recent products */}
      <div className="bg-background rounded-xl border border-border p-6 mt-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-foreground">Produtos Recentes</h2>
          <Link href="/admin/produtos" className="text-sm text-primary hover:underline">
            Ver todos
          </Link>
        </div>
        <div className="space-y-3">
          {products.slice(-5).reverse().map((product) => (
            <div key={product.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
              <div
                className="w-10 h-10 rounded-lg bg-secondary bg-cover bg-center flex-shrink-0"
                style={{ backgroundImage: `url(${product.image})` }}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                <p className="text-xs text-muted-foreground capitalize">{product.category}</p>
              </div>
              <p className="text-sm font-semibold text-primary whitespace-nowrap">
                {new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(product.price)}
              </p>
            </div>
          ))}
          {products.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">Nenhum produto cadastrado.</p>
          )}
        </div>
      </div>
    </div>
  )
}
