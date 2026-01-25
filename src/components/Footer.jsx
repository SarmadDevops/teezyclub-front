import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 mt-16">
      <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-2">Men’s Tracksuits</h3>
          <p>Premium tracksuits for sports, gym & casual wear.</p>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Quick Links</h3>
          <ul>
            <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link to="/shop" className="hover:text-blue-400 transition">Shop</Link></li>
            <li><Link to="/about" className="hover:text-blue-400 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg mb-2">Contact</h3>
          <p>Email: info@tracksuits.com</p>
          <p>Phone: +92 300 1234567</p>
        </div>
      </div>
      <p className="text-center mt-6 text-gray-400">&copy; 2026 Men’s Tracksuits. All rights reserved.</p>
    </footer>
  );
}
