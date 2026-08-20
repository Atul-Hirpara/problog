import { Container, Logo, LogoutBtn } from "../index";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Menu, X, PenSquare } from "lucide-react";

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
  ];

  const getNavButtonClasses = (slug) =>
    location.pathname === slug
      ? "rounded-full border border-stone-300 bg-transparent px-5 py-2 text-sm font-semibold text-black shadow-none"
      : "rounded-full px-5 py-2 text-sm font-medium text-black hover:bg-amber-100 hover:text-black";

  const getNavButtonClassesMobile = (slug) =>
    location.pathname === slug
      ? "mb-2 flex w-full items-center rounded-xl border border-stone-300 bg-transparent px-4 py-3 text-left text-sm font-semibold text-black shadow-none"
      : "mb-2 flex w-full items-center rounded-xl px-4 py-3 text-left text-sm font-medium text-black hover:bg-amber-100 hover:text-black";

  return (
    <header
      className={`fixed left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "top-4" : "top-0"}`}>
      <div
        className={`transition-all duration-500 ${
          scrolled
            ? "mx-auto max-w-7xl rounded-2xl border border-stone-200 bg-stone-50/90 backdrop-blur-xl shadow-2xl"
            : "w-full border-b border-stone-200 bg-stone-50"
        }`}>
          
        <Container>
          <nav className="flex h-20 items-center justify-between">

            {/* Logo */}

            <Link
              to="/"
              className="flex items-center gap-3 rounded-2xl border border-transparent px-3 py-2 transition-all duration-300"
            >
              <Logo src="/newlogo.avif" alt="ProBlog" width="56px" showText={true} />
            </Link>

            {/* Desktop Menu */}

            <ul className="hidden items-center gap-2 lg:flex">

              {navItems.map(
                (item) =>
                  item.active && (
                    <li key={item.name}>
                      <button
                        onClick={() => navigate(item.slug)}
                        className={`${getNavButtonClasses(item.slug)} transition-all duration-300`}
                      >
                        {item.name}
                      </button>
                    </li>
                  )
              )}

              {authStatus && (
                <li>
                  <button
                    onClick={() => navigate("/add-post")}
                    className="mr-2 flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-600"
                  >
                    <PenSquare size={16} />
                    Write
                  </button>
                </li>
              )}

              {authStatus && (
                <li>
                  <LogoutBtn />
                </li>
              )}

            </ul>

            {/* Mobile Button */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="rounded-xl p-2 text-stone-700 transition hover:bg-stone-200 lg:hidden"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </nav>

            {/* Mobile Menu */}

            <div
              className={`overflow-hidden transition-all duration-500 lg:hidden ${
                menuOpen ? "max-h-[500px] pb-6" : "max-h-0"
              }`}
            >
              <div className="mt-2 rounded-2xl border border-stone-200 bg-white p-3 shadow-lg">

                {navItems.map(
                  (item) =>
                    item.active && (
                      <button
                        key={item.name}
                        onClick={() => {
                          navigate(item.slug);
                          setMenuOpen(false);
                        }}
                        className={`${getNavButtonClassesMobile(item.slug)} transition-all duration-300`}
                      >
                        {item.name}
                      </button>
                    )
                )}

                {authStatus && (
                  <button
                    onClick={() => {
                      navigate("/add-post");
                      setMenuOpen(false);
                    }}
                    className="mb-3 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-semibold
                      text-white transition-all duration-300 hover:bg-amber-600">
                    <PenSquare size={18} />
                    Write New Blog
                  </button>
                )}

                {authStatus && (
                  <div className="flex justify-center">
                    <LogoutBtn />
                  </div>
                )}
              </div>
            </div>
        </Container>

        {/* Bottom Accent Line */}

        <div
          className={`h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent transition-all duration-500
            ${scrolled ? "opacity-100" : "opacity-40"}`} />
      </div>
    </header>
  );
}

export default Header;