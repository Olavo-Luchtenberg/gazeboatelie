import type { Product } from "./cart-context"

export const categories = [
  { id: "ceramica", name: "Cerâmica", description: "Peças únicas feitas à mão" },
  { id: "tecidos", name: "Tecidos", description: "Bordados e tecelagem artesanal" },
  { id: "madeira", name: "Madeira", description: "Esculturas e objetos decorativos" },
  { id: "decoracao", name: "Decoração", description: "Peças para transformar seu lar" },
]

export const products: Product[] = [
  {
    id: "1",
    name: "Vaso Cerâmica Rústico",
    price: 189.9,
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&q=80",
    category: "ceramica",
    description:
      "Vaso artesanal feito em cerâmica de alta temperatura. Cada peça é única, com variações naturais de cor e textura que refletem o processo manual de criação.",
  },
  {
    id: "2",
    name: "Bowl Decorativo Azul",
    price: 129.9,
    image: "https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=800&q=80",
    category: "ceramica",
    description:
      "Bowl em cerâmica esmaltada com acabamento em azul cobalto. Perfeito para decoração ou uso funcional.",
  },
  {
    id: "3",
    name: "Conjunto de Xícaras",
    price: 159.9,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80",
    category: "ceramica",
    description:
      "Conjunto com 4 xícaras de café em cerâmica artesanal. Design minimalista com detalhes orgânicos.",
  },
  {
    id: "4",
    name: "Almofada Bordada",
    price: 219.9,
    image: "https://images.unsplash.com/photo-1629949009765-40fc74c9ec21?w=800&q=80",
    category: "tecidos",
    description:
      "Almofada com bordado manual em algodão orgânico. Padrões inspirados na flora brasileira.",
  },
  {
    id: "5",
    name: "Manta de Tear",
    price: 349.9,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    category: "tecidos",
    description:
      "Manta tecida em tear manual com fios de algodão natural. Ideal para decoração ou aconchego.",
  },
  {
    id: "6",
    name: "Tapete Macramê",
    price: 289.9,
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80",
    category: "tecidos",
    description:
      "Tapete em macramê feito à mão com cordão de algodão cru. Peça exclusiva para ambientes modernos.",
  },
  {
    id: "7",
    name: "Escultura em Madeira",
    price: 459.9,
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?w=800&q=80",
    category: "madeira",
    description:
      "Escultura abstrata em madeira de reflorestamento. Acabamento natural que preserva os veios da madeira.",
  },
  {
    id: "8",
    name: "Porta-Joias Artesanal",
    price: 179.9,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    category: "madeira",
    description:
      "Caixa porta-joias em madeira maciça com acabamento em cera de abelha. Interior forrado em veludo.",
  },
  {
    id: "9",
    name: "Tábua de Corte Premium",
    price: 199.9,
    image: "https://images.unsplash.com/photo-1594226801341-41427b4e5c22?w=800&q=80",
    category: "madeira",
    description:
      "Tábua de corte em madeira teca com design moderno. Tratada com óleo mineral alimentício.",
  },
  {
    id: "10",
    name: "Luminária Pendente",
    price: 389.9,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80",
    category: "decoracao",
    description:
      "Luminária pendente em fibra natural trançada. Cria uma iluminação ambiente aconchegante.",
  },
  {
    id: "11",
    name: "Espelho Decorativo",
    price: 279.9,
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
    category: "decoracao",
    description:
      "Espelho com moldura em macramê artesanal. Combina com diversos estilos de decoração.",
  },
  {
    id: "12",
    name: "Cachepô de Cerâmica",
    price: 119.9,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80",
    category: "decoracao",
    description:
      "Cachepô em cerâmica esmaltada para plantas. Design moderno com acabamento fosco.",
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((product) => product.category === categoryId)
}

export function getCategoryName(categoryId: string): string {
  const category = categories.find((cat) => cat.id === categoryId)
  return category ? category.name : categoryId
}
