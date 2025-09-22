// import { motion } from "framer-motion";
// import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

// export default function Contact() {
//   return (
//     <section id="contact" className="px-8 py-16 bg-gray-50">
//       <motion.div
//         className="max-w-3xl mx-auto text-center"
//         initial={{ opacity: 0, y: 50 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 1 }}
//       >
//         {/* Heading */}
//         <motion.h2
//           className="text-3xl font-semibold mb-4 cursor-default"
//           whileHover={{ scale: 1.05, color: "#ef4444" }} // red-500 on hover
//         >
//           Contact Us
//         </motion.h2>

//         {/* Address & Phone */}
//         <motion.p
//           className="text-gray-600 mb-1"
//           whileHover={{ scale: 1.03, color: "#000" }}
//         >
//           123 Luxury Street, New Delhi
//         </motion.p>
//         <motion.p
//           className="text-gray-600 mb-4"
//           whileHover={{ scale: 1.03, color: "#000" }}
//         >
//           📞 +91 9876543210
//         </motion.p>

//         {/* Social Icons */}
//         <div className="flex justify-center gap-6 mb-8 text-xl">
//           <motion.a
//             href="#"
//             className="text-gray-700"
//             whileHover={{ scale: 1.2, color: "#1877F2" }} // Facebook blue
//           >
//             <FaFacebookF />
//           </motion.a>
//           <motion.a
//             href="#"
//             className="text-gray-700"
//             whileHover={{ scale: 1.2, color: "#E4405F" }} // Instagram pink
//           >
//             <FaInstagram />
//           </motion.a>
//           <motion.a
//             href="#"
//             className="text-gray-700"
//             whileHover={{ scale: 1.2, color: "#1DA1F2" }} // Twitter blue
//           >
//             <FaTwitter />
//           </motion.a>
//         </div>

//         {/* Contact Form */}
//         <form className="flex flex-col gap-4">
//           <motion.input
//             type="text"
//             placeholder="Your Name"
//             className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
//             whileHover={{ scale: 1.02, boxShadow: "0px 4px 12px rgba(0,0,0,0.1)" }}
//           />
//           <motion.input
//             type="email"
//             placeholder="Your Email"
//             className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
//             whileHover={{ scale: 1.02, boxShadow: "0px 4px 12px rgba(0,0,0,0.1)" }}
//           />
//           <motion.textarea
//             placeholder="Your Message"
//             className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
//             rows={5}
//             whileHover={{ scale: 1.02, boxShadow: "0px 4px 12px rgba(0,0,0,0.1)" }}
//           ></motion.textarea>
//           <motion.button
//             type="submit"
//             className="bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//           >
//             Send Message
//           </motion.button>
//         </form>
//       </motion.div>
//     </section>
//   );
// }


import { useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", comment: "" });
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setMsg(data.message);
      setForm({ name: "", email: "", comment: "" });
    } catch (err) {
      setMsg("❌ Error submitting form");
    }
  };

  return (
    <section id="contact" className="px-8 py-16 bg-gray-50">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-3xl font-semibold mb-4">Contact Us</h2>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-8 text-gray-700 text-xl">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaTwitter /></a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 max-w-md mx-auto"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
            required
          />
          <textarea
            name="comment"
            placeholder="Your Message"
            value={form.comment}
            onChange={handleChange}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500"
            rows={5}
            required
          ></textarea>
          <button
            type="submit"
            className="bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
          >
            Send Message
          </button>
        </form>

        {msg && <p className="mt-4 text-green-600">{msg}</p>}
      </motion.div>
    </section>
  );
}