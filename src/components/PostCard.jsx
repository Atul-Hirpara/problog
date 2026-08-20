import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import appwriteService from "../appwrite/config";

function PostCard({ $id, title, featuredImage, content }) {

  return (
    <Link
      to={`/post/${$id}`}
      className="group block h-full"
    >
      <article
        className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-500
          hover:-translate-y-2 hover:border-amber-200 hover:shadow-2xl">

        {/* Image */}
        <div className="relative h-60 overflow-hidden">

          <img
            src={appwriteService.getFileView(featuredImage)}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"/>

          {/* Badge */}
          <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold
              text-slate-700 backdrop-blur"
            >
            <BookOpen size={14} />
            Article
          </div>

        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">

          <h2 className="text-2xl font-bold leading-snug text-slate-900 transition-colors duration-300">
            {title}
          </h2>

          <div className="mt-auto pt-6">

            <span className="inline-flex items-center gap-2 font-semibold text-amber-700">
              Read Story

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </span>

          </div>

        </div>

      </article>
    </Link>
  );
}

export default PostCard;