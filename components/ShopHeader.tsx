import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Shop } from "@/data/shop";

interface ShopHeaderProps {
  shop: Shop;
}

export function ShopHeader({ shop }: ShopHeaderProps) {
  return (
    <header className="flex flex-col items-center pt-8 pb-6 px-4 bg-white">
      <div className="relative mb-4">
        <div className="relative">
          <Image
            src={shop.profileImage}
            alt={shop.name}
            width={128}
            height={128}
            className="rounded-full object-cover border-4 border-gray-50 shadow-lg"
            priority
          />
          {shop.isOpen && (
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 z-10">
              <Badge className="bg-green-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg border-2 border-white">
                Open Now
              </Badge>
            </div>
          )}
        </div>
      </div>
      
      <h1 className="text-2xl font-bold text-gray-900 mb-2.5 text-center px-2">
        {shop.name}
      </h1>
      
      <div className="flex items-center gap-1.5 text-gray-600 mb-1">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <span className="text-sm font-medium">{shop.location}</span>
      </div>
    </header>
  );
}
