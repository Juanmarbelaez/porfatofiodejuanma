import { Link, useLocation } from "react-router-dom";
import { Home, User, BookOpen, Archive } from "lucide-react";

const links = [
  { to: "/", label: "Inicio", icon: Home },
  { to: "/perfil", label: "Perfil", icon: User },
  { to: "/experiencias", label: "Experiencias", icon: BookOpen },
  { to: "/evidencias", label: "Evidencias", icon: Archive },
];

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b border-border/50 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="font-serif text-xl tracking-tight text-primary">
          Portafolio CAS
        </Link>
        <div className="flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
