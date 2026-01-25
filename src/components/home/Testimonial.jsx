export default function Testimonials() {
  const testimonials = [
    {
      name: "Ali",
      text: "Best tracksuit I ever bought!"
    },
    {
      name: "Sarah",
      text: "Premium quality at great price."
    },
    {
      name: "Hamza",
      text: "Comfortable & stylish."
    }
  ];

  return (
    <section className="px-6 md:px-12 py-16 bg-white">
      <h2 className="text-2xl md:text-4xl font-bold mb-10 text-center">
        What Our Customers Say
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center
                       hover:bg-white hover:shadow-lg transition-all duration-300"
          >
            <p className="text-gray-700 italic mb-4 text-sm md:text-base">
              “{item.text}”
            </p>

            <span className="font-bold text-purple-700">
              — {item.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
