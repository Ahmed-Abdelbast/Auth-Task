'use client';
import React, { useEffect, useState } from 'react';
import Navbar from '../Navbar/Navbar';
import ProductDetails from '../ProductDetails/ProductDetails';
import Progress from '../Progress/Progress';
import Comments from '../comments/Comments';
import SimilarProductsSlider from '../SimelerProduct/SimilarProductsSlider';
import Footer from '../Footer/Footer';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      router.push('/login');
    } else {
      setToken(storedToken);
    }
  }, [router]);

  // لو لسه مش على client أو مفيش token
  if (!isClient || !token) return null;

  return (
    <>
      <Navbar />

      <div className="h-33.5 mt-16.25 md:mt-0 w-full md:h-71 flex justify-items-center items-center bg-[#F5F5F5]">
        <h1 className="text-center w-full font-bold text-black text-3xl">
          Product Details
        </h1>
      </div>

      <div className="bg-[#ECECEC66] md:w-[80%] mx-auto rounded-xl my-3 p-4">
        <p>Home {'>'} Our Category {'>'} Product Details</p>
      </div>

      <div className="md:w-[80%] mx-auto">
        <ProductDetails />
      </div>

      <div className="md:w-[80%] mx-auto">
        <Progress />
        <Comments />
        <SimilarProductsSlider />
      </div>

      <Footer />
    </>
  );
}
