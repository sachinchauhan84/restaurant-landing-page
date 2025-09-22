export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-4 shadow-md bg-white z-50">
      {/* Logo with hover effect */}
      <h1 className="text-2xl font-bold text-red-600 transition-transform duration-300 hover:scale-110 hover:text-red-700 cursor-pointer">
        FiveStar
      </h1>

      {/* Menu Links with hover effect */}
      <div className="space-x-6">
        <a
          href="#menu"
          className="transition duration-300 hover:text-red-500 hover:underline"
        >
          Menu
        </a>
        <a
          href="#about"
          className="transition duration-300 hover:text-red-500 hover:underline"
        >
          About
        </a>
        <a
          href="#contact"
          className="transition duration-300 hover:text-red-500 hover:underline"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}