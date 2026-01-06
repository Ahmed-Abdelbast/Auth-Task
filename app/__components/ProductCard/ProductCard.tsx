'use client';

import Image from "next/image";
import { Heart, ShoppingCart, Star } from "lucide-react";


interface ProductCardProps {
  image: any;
  discount?: number;
  category: string;
  rating: number;
  description: string;
  price: number;
  colors: string[];
}

const ProductCard = ({
  image,
  discount,
  category,
  rating,
  description,
  price,
  colors,
}: ProductCardProps) => {
  return (
    <div className=" rounded-xl overflow-hidden hover:shadow-lg transition bg-white">

      {/* Image */}
      <div className="relative bg-[#F5F5F5] h-[260px]">

        {/* Discount */}
        {discount && (
          <span className="absolute top-3 left-3 bg-black text-white text-sm px-3 py-1 rounded-full">
            {discount}% OFF
          </span>
        )}

        {/* Icons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button className="bg-white p-2 rounded-full shadow hover:bg-black hover:text-white transition">
            <Heart size={18} />
          </button>
          <button className="bg-white p-2 rounded-full shadow hover:bg-black hover:text-white transition">
            <ShoppingCart size={18} className="group-hover:text-white" />
          </button>
        </div>

        <Image
          src={image}
          alt="Product"
          fill
          className="object-contain p-6"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">

        {/* Category + Rating */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">{category}</span>

          <div className="flex items-center gap-1 text-sm">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{rating}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-800 font-medium line-clamp-2">
          {description}
        </p>

        {/* Price + Colors */}
        <div className="flex justify-between items-center pt-2">

          <span className="font-bold text-lg">
            ${price}
          </span>

          <div className="flex gap-2">
            {colors.map((color, index) => (
              <span
                key={index}
                className="w-4 h-4 rounded-full border"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
