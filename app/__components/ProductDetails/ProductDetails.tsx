'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ShoppingCart, Heart, HelpCircle, ShoppingCartIcon } from 'lucide-react';

import imagemain from '../../../public/main.png';
import image1 from '../../../public/image1.png';
import image2 from '../../../public/image2.png';
import image3 from '../../../public/image3.png';

const images = [
    image1,
    image2,
    image3,
];

const ProductDetails = () => {
    const [activeImage, setActiveImage] = useState(images[0]);
    const [quantity, setQuantity] = useState(1);
    const [selectedType, setSelectedType] = useState('');
    const [selectedSize, setSelectedSize] = useState('');


    return (
        <div className="">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-wrap -mx-4">

                    {/* Images */}
                    <div className="w-full md:w-1/2 px-4 mb-8">
                        <div className="relative w-full h-100 rounded-2xl shadow-md overflow-hidden">
                            <Image
                                src={imagemain}
                                alt="Product Image"
                                fill
                                className="object-cover bg-[#F5F5F5]"
                            />
                        </div>

                        <div className="flex gap-4 py-4 justify-center overflow-x-auto">
                            {images.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveImage(img)}
                                    className={`relative size-40 bg-[#F5F5F5] md:size-40 sm:size-30 rounded-md overflow-hidden transition
                    ${activeImage === img ? 'ring-2 ring-black' : 'opacity-60 hover:opacity-100'}
                  `}
                                >
                                    <Image src={img} alt="Thumbnail" fill className="object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Details */}
                    <div className="w-full md:w-1/2 px-4">
                        <div className='flex justify-between items-center'>
                            <div className="flex items-center gap-2 mb-2 border border-[#BE968E] px-3 py-1 rounded-full">
                                <p className='text-[#BE968E]'>T-Shirt</p>
                            </div>
                            <div className='flex items-center gap-4'>
                                <button className='border text-[#BE968E] border-gray-150 p-2 rounded-md hover:bg-gray-100 transition'>
                                    <ShoppingCartIcon size={20} />

                                </button>
                                <button className='border border-gray-150 p-2 text-[#BE968E] rounded-md hover:bg-gray-100 transition'>
                                    <Heart size={20} />
                                </button>
                            </div>
                        </div>
                        <h2 className="text-3xl font-bold mb-2">Premium Wireless Headphones</h2>
                        <p className="text-gray-600 mb-4">SKU: WH1000XM4</p>

                        <div className="mb-4">
                            <span className="text-2xl font-bold mr-2">$349.99</span>
                            <span className="text-gray-500 line-through">$399.99</span>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center mb-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <span key={i} className="text-yellow-500 text-xl">★</span>
                            ))}
                            <span className="ml-2 text-gray-600">4.5 (120 reviews)</span>
                        </div>

                        <p className="text-gray-700 mb-6">
                            Experience premium sound quality and industry-leading noise cancellation
                            with these wireless headphones.
                        </p>
                        {/* Type & Size */}
                        <div className="mb-6 space-y-4">

                            {/* Type */}
                            <div className='md:w-[50%]'>
                                <label className="block font-semibold mb-1">Type:</label>
                                <select
                                    value={selectedType}
                                    onChange={(e) => setSelectedType(e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[#BE968E]"
                                >
                                    <option value="">Select Type</option>
                                    <option value="men">Men</option>
                                    <option value="women">Women</option>
                                    <option value="kids">Kids</option>
                                </select>
                            </div>

                            {/* Size */}
                            <div className='md:w-[50%]'>
                                <label className="block font-semibold mb-1">Size:</label>
                                <select
                                    value={selectedSize}
                                    onChange={(e) => setSelectedSize(e.target.value)}
                                    className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-1 focus:ring-[#BE968E]"
                                >
                                    <option value="">Select Size</option>
                                    <option value="S">Small (S)</option>
                                    <option value="M">Medium (M)</option>
                                    <option value="L">Large (L)</option>
                                    <option value="XL">Extra Large (XL)</option>
                                </select>
                            </div>

                        </div>


                        {/* Colors */}
                        <div className="mb-6">
                            <h3 className="font-semibold mb-2">Color:</h3>
                            <div className="flex gap-2">
                                <span className="w-8 h-8 rounded-full bg-black cursor-pointer ring-1 ring-gray-300" />
                                <span className="w-8 h-8 rounded-full bg-gray-300 cursor-pointer ring-1 ring-gray-300" />
                                <span className="w-8 h-8 rounded-full bg-blue-500 cursor-pointer ring-1 ring-gray-300" />
                                <span className="w-8 h-8 rounded-full bg-amber-300 cursor-pointer ring-1 ring-gray-300" />
                                <span className="w-8 h-8 rounded-full bg-teal-500 cursor-pointer ring-1 ring-gray-300" />

                            </div>
                        </div>

                        {/* Quantity + Add to Cart */}
                        <div className="sm:flex md:flex-row justify-between  items-center gap-4 mb-6">

                            {/* Quantity Controller */}
                            <div className="flex w-[40%]  items-center border border-gray-300 rounded-md overflow-hidden">
                                <button
                                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                                    className="px-4 py-2 text-lg hover:bg-gray-100 transition"
                                >
                                    −
                                </button>

                                <span className="px-5 py-2 font-medium text-gray-800">
                                    {quantity}
                                </span>

                                <button
                                    onClick={() => setQuantity((prev) => prev + 1)}
                                    className="px-4  py-2 text-lg hover:bg-gray-100 transition"
                                >
                                    +
                                </button>
                            </div>

                            <div className='my-5'>
                                <p className='font-bold text-2xl'>300$</p>
                            </div>

                            {/* Add to Cart */}
                            <button className="flex w-full text-center justify-center  items-center gap-2 bg-[#BE968E] text-white px-6 py-3 rounded-md hover:bg-gray-800 transition">
                                <ShoppingCart size={20} />
                                Add to Cart
                            </button>

                        </div>


                        {/* Features */}

                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
