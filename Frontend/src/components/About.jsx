import { motion } from "framer-motion";

const restoImage = "/Dish1.jpg"; // replace with your image path

export default function About() {
  return (
    <section id="about" className="bg-gray-100 px-8 py-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
        
        {/* Image with animation + hover */}
        <motion.img
          src={restoImage}
          alt="Restaurant"
          className="w-full md:w-1/2 rounded-2xl shadow-lg"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.05, rotate: 1 }} // zoom + slight tilt
        />

        {/* Text content with animation + hover */}
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          whileHover={{ scale: 1.03 }} // text zoom slightly
        >
          <h2 className="text-3xl font-semibold mb-4">About Us</h2>
          <p className="text-gray-700">
            FiveStar Restaurant is a luxurious dining experience offering gourmet meals crafted by world-class chefs. 
            Our mission is to serve unforgettable flavors in an elegant atmosphere.
          </p>
        </motion.div>
      </div>
    </section>
  );
}