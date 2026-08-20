import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PenSquare, BookOpen, Sparkles, ArrowRight } from "lucide-react";
import { useSelector } from "react-redux";
import appwriteService from "../appwrite/config";
import { Container, PostCard, Button } from "../components";

function Home() {
  const [posts, setPosts] = useState([]);
  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);

  const totalPosts = posts.length;

  /* ---------------- EMPTY STATE ---------------- */
    if (posts.length === 0) {
    return (
      <main className="min-h-screen bg-stone-50">

        <section className="flex min-h-[85vh] items-center">

          <Container>

            <div className="mx-auto max-w-3xl text-center">

              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-2 text-sm font-semibold
                text-amber-700">
                <Sparkles size={16} />
                Welcome to ProBlog
              </div>

              {/* Heading */}
              <h1 className="mt-8 text-5xl font-black leading-tight text-stone-900 md:text-6xl">
                Every Great Story <br />

                <span className="text-amber-600">
                  Starts Here.
                </span>
              </h1>

              {/* Description */}
              <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-stone-600">
                There are no published articles yet.
                Be the first writer to inspire readers
                with your ideas and experiences.
              </p>

              {/* Buttons */}
              <div className="mt-10 flex flex-wrap justify-center gap-4">

                <Link to="/all-posts">

                  <Button size="lg">
                    Explore Posts
                  </Button>

                </Link>

                {
                  authStatus ? (

                    <Link to="/add-post">

                      <button
                        className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3 font-semibold text-stone-700
                        transition duration-300 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700">

                        <PenSquare size={18} />
                        Write First Story
                      </button>

                    </Link>
                  ) : (
                    <Link to="/login">

                      <button
                        className="rounded-xl border border-stone-300 bg-white px-6 py-3 font-semibold text-stone-700 transition
                        duration-300 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700">
                        Login
                      </button>

                    </Link>
                  )
                }

              </div>

            </div>

          </Container>

        </section>

      </main>
    );
  }

  return (

    <main className="bg-stone-50">

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden py-20">

        {/* Background Decoration */}

        <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-amber-100 blur-3xl opacity-60"></div>
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-orange-100 blur-3xl opacity-60"></div>

        <Container>
          <div className="relative mx-auto max-w-5xl">

            <div className="text-center">

              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-2 text-sm font-semibold text-amber-700">

                <BookOpen size={16} />
                Modern Blogging Platform

              </div>

              <h1 className="mt-8 text-5xl font-black leading-tight text-stone-900 md:text-7xl">
                Write Stories <br />

                <span className="text-amber-600">
                  That Matter.
                </span>
              </h1>

              <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-stone-600">
                Discover inspiring articles from passionate writers,
                publish your own ideas, and become part of a growing
                community of storytellers.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">

                <Link to="/all-posts">

                  <Button size="lg">
                    Explore Articles
                  </Button>

                </Link>

                {authStatus && (

                  <Link to="/add-post">

                    <button
                      className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-6 py-3 font-semibold text-stone-700
                      transition hover:border-amber-400 hover:bg-amber-50 hover:text-amber-700">
                      <PenSquare size={18} />
                      Write Story

                    </button>

                  </Link>

                )}

              </div>

            </div>

            {/* Stats */}
            <div className="mt-20 grid gap-6 md:grid-cols-3">

              <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                <h3 className="text-4xl font-black text-amber-600">
                  {totalPosts}
                </h3>

                <p className="mt-2 text-stone-500">
                  Published Articles
                </p>

              </div>

              <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                <h3 className="text-4xl font-black text-orange-600"> 100% </h3>
                <p className="mt-2 text-stone-500"> Free Publishing </p>

              </div>

              <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                <h3 className="text-4xl font-black text-stone-800"> ∞ </h3>
                <p className="mt-2 text-stone-500"> Endless Ideas </p>

              </div>

            </div>

          </div>

        </Container>
      </section>


      {/* ================= POSTS ================= */}
      <section className="pb-24">
        <Container>

          <div className="mb-12 flex items-end justify-between">

            <div>

              <span className="text-sm font-semibold uppercase tracking-widest text-amber-600"> Latest Collection </span>
              <h2 className="mt-3 text-4xl font-black text-stone-900"> Recent Articles </h2>

              <p className="mt-3 text-stone-500">
                Fresh insights, tutorials and stories from our community.
              </p>

            </div>

            <Link
              to="/all-posts"
              className="hidden items-center gap-2 font-semibold text-amber-600 transition hover:gap-3 md:flex"
              >
              View All
              <ArrowRight size={18} />

            </Link>

          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {posts.map((post) => (

              <PostCard
                key={post.$id}
                {...post}
              />

            ))}

          </div>

        </Container>
      </section>

    </main>

  );
}

export default Home;