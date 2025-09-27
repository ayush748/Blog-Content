import "./App.css";
import { useContext, useEffect } from "react";
import { AppContext } from "./context/AppContext";
import Home from "./Pages/Home";
import TagPage from "./Pages/TagPage";
import CategoryPage from "./Pages/CategoryPage";
import BlogPage from "./Pages/BlogPage";
import { Routes, Route, useSearchParams, useLocation } from "react-router-dom";

export default function App() {
  const { fetchBlogPosts } = useContext(AppContext);
  const [searchParams] = useSearchParams();
  const location = useLocation();

  useEffect(() => {
    const page = Number(searchParams.get("page") ?? 1);

    if (location.pathname.includes("tags")) {
      const tag = decodeURIComponent(location.pathname.split("/").at(-1).replace(/-/g, " "));
      fetchBlogPosts(page, tag);
    } else if (location.pathname.includes("categories")) {
      const category = decodeURIComponent(location.pathname.split("/").at(-1).replace(/-/g, " "));
      fetchBlogPosts(page, null, category);
    } else {
      fetchBlogPosts(page);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:blogId" element={<BlogPage />} />
        <Route path="/tags/:tag" element={<TagPage />} />
        <Route path="/categories/:category" element={<CategoryPage />} />
      </Routes>
    </>
  );
}
