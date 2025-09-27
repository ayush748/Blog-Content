import React from "react";
import { NavLink } from "react-router-dom";

const BlogDetails = ({ post }) => {
  if (!post) return null;

  return (
    <div className="border-b border-gray-300 pb-4 mb-4">
      <NavLink
        to={`/blog/${post.id}`}
        className="text-xl font-bold underline hover:text-blue-600"
      >
        {post.title}
      </NavLink>

      <p className="mt-1 text-sm text-gray-600">
        By <span className="font-medium">{post.author}</span> on{" "}
        <NavLink
          to={`/categories/${post.category?.replace(/-/g, " ")}`}
          className="underline text-blue-500 hover:text-blue-700"
        >
          {post.category}
        </NavLink>
      </p>

      <p className="text-gray-500 text-sm mt-1">Posted on {post.date}</p>

      <p className="mt-2 text-gray-800">{post.content}</p>

      <div className="mt-2 flex flex-wrap gap-2">
        {post.tags?.map((tag, index) => (
          <NavLink
            key={index}
            to={`/tags/${tag.replace(/-/g, " ")}`}
            className="text-blue-500 underline text-sm hover:text-blue-700"
          >
            #{tag}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default BlogDetails;
