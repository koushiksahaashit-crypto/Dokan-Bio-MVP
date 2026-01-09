"use client";

import { Button } from "@/components/ui/button";
import { Shop } from "@/data/shop";

interface ActionBarProps {
    shop: Shop;
}

export function ActionBar({ shop }: ActionBarProps) {
    const handleCall = () => {
        window.location.href = `tel:${shop.phone}`;
    };

    const handleWhatsApp = () => {
        const message = encodeURIComponent("Hello! I'd like to place an order.");
        window.open(`https://wa.me/${shop.whatsapp.replace(/\D/g, "")}?text=${message}`, "_blank");
    };

    return (
        <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm px-4 py-3.5 flex gap-3">
            <Button
                onClick={handleCall}
                className="flex-1 h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold text-base shadow-lg transition-all duration-200 active:scale-[0.98]"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                </svg>
                Call Now
            </Button>

            <Button
                onClick={handleWhatsApp}
                className="flex-1 h-14 rounded-2xl bg-[#25D366] hover:bg-[#20BA5A] active:bg-[#1DA851] text-white font-bold text-base shadow-lg transition-all duration-200 active:scale-[0.98]"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                </svg>
                WhatsApp Order
            </Button>
        </div>
    );
}
