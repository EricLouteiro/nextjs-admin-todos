import { ProductCard } from "@/modules/dashboard/products";
import { products } from "@/modules/dashboard/products/data/products";

export default function NamePage() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
}
