"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { useCart } from "@/contexts/cart-context";

const categories = [
  {
    id: "outer-001",
    name: "아우터",
    description: "클래식한 코트부터 트렌디한 재킷까지",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936",
    price: 299000,
  },
  {
    id: "dress-001",
    name: "드레스",
    description: "특별한 날을 위한 우아한 드레스 컬렉션",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1883",
    price: 399000,
  },
  {
    id: "accessory-001",
    name: "악세서리",
    description: "스타일을 완성하는 섬세한 디테일",
    image: "https://images.unsplash.com/photo-1611923134239-b9be5816e23c?q=80&w=1887",
    price: 99000,
  },
];

export function ProductsSection() {
  const { addToCart } = useCart();

  const handleAddToCart = (category: typeof categories[0], e: React.MouseEvent) => {
    e.preventDefault();
    addToCart({
      id: category.id,
      name: category.name,
      price: category.price,
      image: category.image,
    });
  };
  return (
    <section id="products" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 lg:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-foreground tracking-tight text-balance">
            미래를 위한 글로벌 접근,
            <br />
            새로운 패션 모델
          </h2>
        </div>

        {/* Category Grid */}
        <div className="grid md:grid-cols-3 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group relative aspect-[3/4] overflow-hidden cursor-pointer"
              onClick={(e) => handleAddToCart(category, e)}
            >
              <img
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/30 transition-colors duration-300" />
              
              {/* Plus Icon */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Plus className="h-4 w-4 text-foreground" />
              </div>
              
              {/* Category Name and Price */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-serif text-xl lg:text-2xl text-card mb-1">{category.name}</h3>
                <p className="text-sm text-card/80">₩{category.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-6">프로젝트에 대해 이야기해요</p>
          <button className="inline-flex items-center justify-center px-6 py-3 text-sm tracking-wide bg-foreground text-background hover:bg-foreground/90 transition-colors">
            문의하기
          </button>
        </div>
      </div>
    </section>
  );
}
