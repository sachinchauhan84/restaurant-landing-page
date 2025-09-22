export default function DishCard({ image, name, description, lazy }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-2xl">
      <img
        src={image}
        alt={name}
        className="w-full h-64 object-cover"
        loading={lazy ? "lazy" : "eager"} // lazy loading applied
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
