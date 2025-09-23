import { useState, useEffect } from "react";
import DishCard from "./DishCard";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function MenuCarousel() {
  const dishes = [
    { image: "/dish3.jpg", name: "Grilled Salmon", description: "Fresh Atlantic salmon with lemon butter." },
    { image: "/dish4.jpg", name: "Steak Royale", description: "Premium steak served with red wine sauce." },
    { image: "/dish5.jpg", name: "Chicken Curry", description: "Spicy chicken curry with fresh herbs." },
    { image: "/Dish2.jpg", name: "Pasta Alfredo", description: "Creamy pasta served with parmesan." },
    { image: "/Dish1.jpg", name: "Veggie Delight", description: "Healthy mix of grilled seasonal veggies." },
  ];

  const [startIndex, setStartIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3); // default for desktop

  // Update visibleCount based on screen width
  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 768) {
        setVisibleCount(1); // mobile → 1 card
      } else {
        setVisibleCount(3); // desktop → 3 cards
      }
    };

    updateVisibleCount(); // initial check
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex(prev =>
        prev + 1 >= dishes.length - visibleCount + 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [dishes.length, visibleCount]);

  const handlePrev = () => {
    setStartIndex(prev => (prev === 0 ? dishes.length - visibleCount : prev - 1));
  };

  const handleNext = () => {
    setStartIndex(prev => (prev + 1 >= dishes.length - visibleCount + 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative flex flex-col justify-center items-center px-4 md:px-8 py-16 bg-white">
      <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-gray-800">
        Discover Our Special Dishes
      </h2>

      <div className="relative flex items-center w-full max-w-6xl">
        {/* Prev Button */}
        <button
          onClick={handlePrev}
          className="absolute -left-4 md:-left-6 z-20 bg-white p-2 md:p-3 rounded-full shadow-md hover:bg-red-500 hover:text-white transition"
        >
          <FaChevronLeft />
        </button>

        {/* Dishes */}
        <div className="flex justify-center gap-4 md:gap-6 w-full">
          {dishes.slice(startIndex, startIndex + visibleCount).map((dish, index) => (
            <div key={index} className={`w-full ${visibleCount === 3 ? "md:w-1/3" : "w-full"}`}>
              <DishCard {...dish} lazy={true} />
            </div>
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="absolute -right-4 md:-right-6 z-20 bg-white p-2 md:p-3 rounded-full shadow-md hover:bg-red-500 hover:text-white transition"
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
}
