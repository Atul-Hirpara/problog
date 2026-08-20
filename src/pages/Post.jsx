import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Pencil, Trash2, CalendarDays, BookOpen } from "lucide-react";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

function Post() {

  const [post, setPost] = useState(null);

  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteService.deleteFile(post.featuredImage);
        navigate("/");
      }
    });
  };

  if (!post) return null;

  return (
    <main className="bg-stone-100 min-h-screen py-12">

      <Container>

        {/* HERO IMAGE */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">

          <img
            src={appwriteService.getFileView(post.featuredImage)}
            alt={post.title}
            className="h-[520px] w-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Title */}
          <div className="absolute bottom-10 left-10 max-w-3xl">

            <div className="mb-4 flex items-center gap-3 text-white/90">

              <BookOpen size={18} />

              <span className="text-sm uppercase tracking-[3px]">
                Featured Article
              </span>

            </div>

            <h1 className="text-5xl font-black leading-tight text-white">
              {post.title}
            </h1>

          </div>

          {/* Author Buttons */}
          {isAuthor && (

            <div className="absolute right-8 top-8 flex gap-3">

              <Link to={`/edit-post/${post.$id}`}>

                <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-stone-700 shadow-lg
                  transition hover:-translate-y-1 hover:bg-amber-500 hover:text-white">
                  <Pencil size={18} />
                  Edit
                </button>

              </Link>

              <button
                onClick={deletePost}
                className="flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-red-600">
                <Trash2 size={18} />
                Delete
              </button>

            </div>
          )}

        </div>


        {/* ARTICLE */}
        <article
          className="mx-auto mt-10 max-w-4xl rounded-3xl bg-white p-10 shadow-xl"
          style={{ position: 'relative', zIndex: 0 }}>

          {/* Meta */}

          <div className="mb-8 flex items-center gap-4 border-b border-stone-200 pb-6">

            <div className="flex items-center gap-2 text-stone-500">

              <CalendarDays size={18} />

              <span>
                Published Article
              </span>

            </div>

          </div>

          {/* Content */}

          <div
            className="browser-css prose prose-lg prose-stone max-w-none prose-headings:text-stone-800 prose-p:text-stone-600
            prose-a:text-amber-600 prose-strong:text-stone-800 prose-img:rounded-xl">

            {parse(post.content)}

          </div>

        </article>

      </Container>

    </main>
  );
}

export default Post;