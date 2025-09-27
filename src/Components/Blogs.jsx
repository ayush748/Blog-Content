import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import BlogDetails from "./BlogDetails";

export default function Blogs() {
  const { posts, loading } = useContext(AppContext);

  if (loading) {
    return (
      <div className="min-h-[60vh] w-full flex justify-center items-center">
        <p className="text-center font-bold text-3xl">Loading...</p>
      </div>
    );
  }

  if (!posts.length) {
    return (
      <div className="min-h-[60vh] w-full flex justify-center items-center">
        <p className="text-center font-bold text-3xl">No Blogs Found!</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-y-10 my-4">
      {posts.map((post) => (
        <BlogDetails key={post.id ?? Math.random()} post={post} />
      ))}
    </div>
  );
}
