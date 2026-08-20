import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";

function AllPosts() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    appwriteService.getPosts([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });

  }, []);

  return (
    <main className="min-h-screen bg-slate-50 py-16">

      <Container>

        {/* Heading */}

        <div className="mb-12 text-center">

          <span className="inline-flex rounded-full bg-amber-100 px-4 py-1 text-sm font-semibold text-amber-700">
            Explore Stories
          </span>

          <h1 className="mt-5 text-4xl font-bold text-slate-900">
            All Articles
          </h1>

          <p className="mt-3 text-slate-500">
            Browse every article published by our community.
          </p>

        </div>

        {/* Posts */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {posts.map((post) => (

            <PostCard
              key={post.$id}
              {...post}
            />

          ))}

        </div>

      </Container>

    </main>
  );
}

export default AllPosts;