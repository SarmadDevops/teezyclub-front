export default function Feature({ icon, title }) {
  return (
    <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-100 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300">
      <div className="text-4xl md:text-6xl mb-4 text-purple-800">{icon}</div>
      <h3 className="text-lg md:text-xl font-bold">{title}</h3>
    </div>
  );
}
