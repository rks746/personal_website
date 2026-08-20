import { NavLink } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "Education", path: "/education" },
  { name: "Projects", path: "/projects" },
  { name: "Writings", path: "/writings" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">

        <NavLink
          to="/"
          className="text-xl font-bold tracking-tight text-white"
        >
          Rahul Kumar Singh
        </NavLink>

        <nav className="flex gap-8">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `transition-colors ${
                  isActive
                    ? "text-white"
                    : "text-slate-400 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}