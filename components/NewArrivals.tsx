"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Product } from "@/data/shop";

interface NewArrivalsProps {
    products: Product[];
    shopWhatsApp: string;
}

export function NewArrivals({ products, shopWhatsApp }: NewArrivalsProps) {
    const newProducts = products.filter((p) => p.isNew);

    const handleOrder = (productName: string) => {
        const message = encodeURIComponent(`I want to buy ${productName}`);
        window.open(`https://wa.me/${shopWhatsApp.replace(/\D/g, "")}?text=${message}`, "_blank");
    };

    if (newProducts.length === 0) {
        return null;
    }

    return (
        <section className="px-4 py-6 bg-white">
            <h2 className="text-xl font-bold text-gray-900 mb-5">New Arrivals</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 snap-x snap-mandatory">
                {newProducts.map((product) => (
                    <div
                        key={product.id}
                        className="flex-shrink-0 w-52 rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-200 snap-start"
                    >
                        <div className="relative w-52 h-52 bg-gray-100">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="208px"
                            />
                            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                                NEW
                            </div>
                        </div>
                        <div className="p-4">
                            <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2 min-h-[2.5rem]">
                                {product.name}
                            </h3>
                            <p className="text-lg font-bold text-gray-900 mb-3">
                                ৳{product.price.toLocaleString()}
                            </p>
                            <Button
                                onClick={() => handleOrder(product.name)}
                                className="w-full rounded-xl bg-gray-900 hover:bg-gray-800 active:bg-gray-950 text-white text-sm h-10 font-semibold transition-all duration-200 active:scale-[0.98] shadow-md"
                            >
                                Order
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
