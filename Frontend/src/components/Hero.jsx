import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const slides = [
  {
    image: "/bg-1.jpg",
    title: "Savor the Finest Grilled Salmon",
    description: "Indulge in perfectly grilled salmon, kissed with lemon butter and fresh herbs."
  },
  {
    image: "/bg-2.jpg",
    title: "Steak Royale Experience",
    description: "Juicy premium steak cooked to perfection, paired with a rich red wine sauce."
  },
  {
    image: "/bg-3.jpg",
    title: "Spicy Chicken Curry Delight",
    description: "Aromatic and flavorful chicken curry crafted with fresh spices and herbs."
  },
  {
    image: "/bg-4.jpg",
    title: "Creamy Pasta Alfredo",
    description: "Silky pasta tossed in a luscious Alfredo sauce for a comforting taste."
  },
  {
    image: "/bg-5.jpg",
    title: "Veggie Garden Medley",
    description: "A vibrant mix of seasonal vegetables grilled to perfection and served with love."
  }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[currentIndex];

  return (
    <header className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-gray-100">
      
      {/* Current Slide Image */}
      <img
        src={currentSlide.image}
        alt={currentSlide.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-opacity-40"></div>

      {/* Slide Text */}
      <div className="relative z-10 text-center px-8 md:px-24">
        <h2 className="text-white text-4xl md:text-6xl font-bold mb-4 transition-transform duration-500 hover:scale-110 hover:text-red-400">
          {currentSlide.title}
        </h2>
        <p className="text-white text-lg md:text-xl transition-colors duration-300 hover:text-red-300">
          {currentSlide.description}
        </p>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 bg-white text-black p-3 rounded-full shadow-md hover:bg-red-500 hover:text-white transition"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 bg-white text-black p-3 rounded-full shadow-md hover:bg-red-500 hover:text-white transition"
      >
        <FaChevronRight />
      </button>

      <style jsx>{`
        header {
          transition: transform 0.5s ease-in-out;
        }
        header:hover {
          transform: scale(1.02);
        }
      `}</style>
    </header>
  );
}