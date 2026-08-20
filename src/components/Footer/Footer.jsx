import { Link } from "react-router-dom";
import Logo from "../Logo";

function Footer() {

  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300">

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}

          <div className="lg:pr-10">
            <div className="mb-6 flex items-center gap-3 rounded-3xl bg-slate-900/60 p-4 shadow-lg shadow-slate-950/10">
              <Logo src="/newlogo.avif" alt="Pro Blog" width="48px" showText={false} />
              <div>
                <h2 className="text-xl font-bold text-white">ProBlog</h2>
                <p className="text-sm text-slate-400">Publishing platform for writers.</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              ProBlog is a modern publishing platform where writers
              share ideas, inspire readers, and create meaningful stories
              with the community.
            </p>

            <div className="mt-6 flex gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm transition hover:bg-orange-500
                hover:text-white">
                f
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm transition hover:bg-orange-500
                hover:text-white">
                X
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm transition hover:bg-orange-500
                hover:text-white">
                ln
              </span>
            </div>

          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-slate-400 transition hover:text-orange-400">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/all-posts"
                  className="text-slate-400 transition hover:text-orange-400">
                  All Posts
                </Link>
              </li>

              <li>
                <Link
                  to="/add-post" 
                  className="text-slate-400 transition hover:text-orange-400">
                  Write a Blog
                </Link>
              </li>

            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className=" mb-6 text-lg font-semibold text-white">
              Support
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-slate-400 transition hover:text-orange-400">
                  Help Center
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-slate-400 transition hover:text-orange-400">
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-slate-400 transition hover:text-orange-400">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className=" mb-6 text-lg font-semibold text-white">
              Legal
            </h3>

            <ul className="space-y-4">
              <li>
                <Link
                  to="/"
                  className="text-slate-400 transition hover:text-orange-400">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-slate-400 transition hover:text-orange-400">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="text-slate-400 transition hover:text-orange-400">
                  Cookies Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}

        <div className=" mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 md:flex-row">
          
          <p> © {year} ProBlog. All rights reserved.</p>

        </div>
      </div>
    </footer>

  );
}

export default Footer;