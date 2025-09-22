import { useState, useEffect } from "react";
import DishCard from "./DishCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function MenuCarousel() {
  const dishes = [
    { image: "/dish3.jpg", name: "Grilled Salmon", description: "Fresh Atlantic salmon with lemon butter." },
    { image: "/dish4.jpg", name: "Steak Royale", description: "Premium steak served with red wine sauce." },
    { image: "/dish5.jpg", name: "Chicken Curry", description: "Spicy chicken curry with fresh herbs." },
    { image: "/dish6.jpg", name: "Pasta Alfredo", description: "Creamy pasta served with parmesan." },
    { image: "/dish7.jpg", name: "Veggie Delight", description: "Healthy mix of grilled seasonal veggies." },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 3;

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex(prev =>
        prev + 1 >= dishes.length - visibleCount + 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [dishes.length]);

  const handlePrev = () => {
    setStartIndex(prev => (prev === 0 ? dishes.length - visibleCount : prev - 1));
  };

  const handleNext = () => {
    setStartIndex(prev => (prev + 1 >= dishes.length - visibleCount + 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative flex flex-col justify-center items-center px-8 py-16 bg-white">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
        Discover Our Special Dishes
      </h2>

      <div className="relative flex items-center w-full max-w-6xl">
        {/* Prev Button */}
        <button
          onClick={handlePrev}
          className="absolute -left-6 z-20 bg-white p-3 rounded-full shadow-md hover:bg-red-500 hover:text-white transition"
        >
          <FaChevronLeft />
        </button>

        {/* Dishes */}
        <div className="flex justify-center gap-6 w-full">
          {dishes.slice(startIndex, startIndex + visibleCount).map((dish, index) => (
            <div key={index} className="w-1/3">
              {/* Pass lazy prop to DishCard */}
              <DishCard {...dish} lazy={true} />
            </div>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="absolute -right-6 z-20 bg-white p-3 rounded-full shadow-md hover:bg-red-500 hover:text-white transition"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}