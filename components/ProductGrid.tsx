"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Product } from "@/data/shop";

interface ProductGridProps {
    products: Product[];
    shopWhatsApp: string;
}

export function ProductGrid({ products, shopWhatsApp }: ProductGridProps) {
    const handleOrder = (productName: string) => {
        const message = encodeURIComponent(`I want to buy ${productName}`);
        window.open(`https://wa.me/${shopWhatsApp.replace(/\D/g, "")}?text=${message}`, "_blank");
    };

    return (
        <section className="px-4 py-6 bg-white">
            <h2 className="text-xl font-bold text-gray-900 mb-5">All Products</h2>
            <div className="grid grid-cols-2 gap-4">
                {products.map((product) => (
                    <Card 
                        key={product.id} 
                        className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-white hover:shadow-lg transition-all duration-200 flex flex-col"
                    >
                        <div className="relative w-full aspect-square bg-gray-100">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 50vw, 33vw"
                            />
                            {product.isNew && (
                                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
                                    NEW
                                </div>
                            )}
                        </div>
                        <CardContent className="p-4 flex-1 flex flex-col">
                            <h3 className="font-semibold text-gray-900 mb-2 text-sm line-clamp-2 min-h-[2.5rem] flex-shrink-0">
                                {product.name}
                            </h3>
                            <p className="text-lg font-bold text-gray-900 mb-3 flex-shrink-0">
                                ৳{product.price.toLocaleString()}
                            </p>
                            <Button
                                onClick={() => handleOrder(product.name)}
                                className="w-full rounded-xl bg-gray-900 hover:bg-gray-800 active:bg-gray-950 text-white text-sm h-10 font-semibold transition-all duration-200 active:scale-[0.98] shadow-md mt-auto"
                            >
                                Order
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}
