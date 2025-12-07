import { Link } from "react-router-dom";
import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-40">
      <nav className="section-container">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex flex-col group">
            <span className="text-xs font-medium tracking-wider uppercase transition-colors text-primary-foreground/80">
              Visit
            </span>
            <span className="text-xl lg:text-2xl font-display font-bold tracking-tight transition-colors text-primary-foreground group-hover:text-primary">
              Hyderabad
            </span>
          </Link>

          {/* Search Button */}
          <button
            className="p-2.5 rounded-full transition-all hover:scale-110 text-primary-foreground hover:bg-primary-foreground/10"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
