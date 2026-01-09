import { ShopHeader } from "@/components/ShopHeader";
import { ActionBar } from "@/components/ActionBar";
import { NewArrivals } from "@/components/NewArrivals";
import { ProductGrid } from "@/components/ProductGrid";
import { shopData, products } from "@/data/shop";

export default function Home() {
  return (
    <main className="min-h-screen bg-white pb-24 max-w-md mx-auto">
      <ShopHeader shop={shopData} />
      <ActionBar shop={shopData} />
      <NewArrivals products={products} shopWhatsApp={shopData.whatsapp} />
      <ProductGrid products={products} shopWhatsApp={shopData.whatsapp} />
    </main>
  );
}
