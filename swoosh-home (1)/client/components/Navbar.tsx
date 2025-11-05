import { Link } from 'react-router-dom';
import AseerLogo from './AseerLogo';

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center">
      <AseerLogo className="absolute left-4 w-8 h-12" />
      <div className="flex items-center justify-center gap-8">

        <div className="hidden md:flex items-center gap-6 py-2 px-4 rounded-full bg-gradient-to-r from-aseer-purple to-aseer-dark border border-white/10">
          <Link to="/" className="text-sm text-white hover:opacity-80 rounded-full px-4 py-1 transition">
            Home
          </Link>
          <Link to="/about-us" className="text-sm text-white hover:opacity-80 rounded-full px-4 py-1 transition">
            About Us
          </Link>
          <Link to="/our-vision" className="text-sm text-white hover:opacity-80 rounded-full px-4 py-1 transition">
            Our Vision
          </Link>
          <Link to="/about-product" className="text-sm text-white hover:opacity-80 rounded-full px-4 py-1 transition">
            Our the product
          </Link>
          <a href="#help" className="text-sm text-white hover:opacity-80 rounded-full px-4 py-1 transition">
            Help
          </a>
        </div>

      </div>
      <div className="absolute right-4 hidden md:block px-4 py-2 rounded-full bg-gradient-to-b from-aseer-purple to-aseer-navy text-white font-montserrat font-bold text-sm hover:scale-110 hover:shadow-2xl transition-all duration-300">
        Sign up
      </div>
    </nav>
  );
}
