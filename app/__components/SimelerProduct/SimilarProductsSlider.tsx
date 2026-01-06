'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';

// import ProductCard from './ProductCard';
// import { products } from '@/data/products';
import ProductCard from '../ProductCard/ProductCard';
import image1 from '@/public/product1.png';
import image2 from '@/public/product2.png';
import image3 from '@/public/product3.png';
import image4 from '@/public/product4.png';

const SimilarProductsSlider = () => {
   const products = [
  {
    id: 1,
    image: image1,
    discount: 25,
    category: 'Dress',
    rating: 4.5,
    reviewsCount: 120,
    description: 'Elegant women dress made from premium fabric, perfect for special occasions.',
    price: 120,
    oldPrice: 160,
    colors: ['#000000', '#9CA3AF', '#3B82F6'],
  },
  {
    id: 2,
    image: image2,
    discount: undefined,
    category: 'Dress',
    rating: 4.2,
    reviewsCount: 80,
    description: 'Light summer dress with comfortable and modern style.',
    price: 90,
    oldPrice: undefined,
    colors: ['#F59E0B', '#10B981'],
  },
  {
    id: 3,
    image: image3,
    discount: 15,
    category: 'Dress',
    rating: 4.8,
    reviewsCount: 200,
    description: 'Classic dress with elegant design and high-quality materials.',
    price: 150,
    oldPrice: 175,
    colors: ['#111827', '#EF4444', '#6366F1'],
  },
  {
    id: 4,
    image: image4,
    discount: undefined,
    category: 'Dress',
    rating: 4.3,
    reviewsCount: 95,
    description: 'Modern dress suitable for daily wear and casual outings.',
    price: 110,
    oldPrice: undefined,
    colors: ['#22C55E', '#0EA5E9'],
  },
  
  {
    id: 5,
    image: image1,
    discount: undefined,
    category: 'Dress',
    rating: 4.3,
    reviewsCount: 95,
    description: 'Modern dress suitable for daily wear and casual outings.',
    price: 110,
    oldPrice: undefined,
    colors: ['#22C55E', '#0EA5E9'],
  },
  
  {
    id: 6,
    image: image1,
    discount: undefined,
    category: 'Dress',
    rating: 4.3,
    reviewsCount: 95,
    description: 'Modern dress suitable for daily wear and casual outings.',
    price: 110,
    oldPrice: undefined,
    colors: ['#22C55E', '#0EA5E9'],
  },
];

  return (
    <div className="relative mt-12">

      {/* Slider */}
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: '.swiper-next',
          prevEl: '.swiper-prev',
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard {...product} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Arrows */}
      <div className="flex justify-center gap-4 mt-6">
        <button className="swiper-prev w-10 h-10 flex items-center justify-center rounded-full border hover:bg-black hover:text-white transition">
          <ChevronLeft />
        </button>
        <button className="swiper-next w-10 h-10 flex items-center justify-center rounded-full border hover:bg-black hover:text-white transition">
          <ChevronRight />
        </button>
      </div>

    </div>
  );
};

export default SimilarProductsSlider;
