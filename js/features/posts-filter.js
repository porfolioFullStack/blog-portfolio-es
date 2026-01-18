import { posts } from "../data/posts.js";
import { qs } from "../utils/dom.js";
import { renderPostsList } from "./posts-render.js";

const applyFilters = (query, topic) => {
  const q = query.trim().toLowerCase();
  return posts.filter((post) => {
    const matchesQuery = !q || post.title.toLowerCase().includes(q) || post.excerpt.toLowerCase().includes(q);
    const matchesTopic = topic === "all" || post.topic === topic;
    return matchesQuery && matchesTopic;
  });
};

export const initPostsFilter = () => {
  const form = qs(".page-posts .filter-bar");
  if (!form) return;

  const search = form.querySelector("input[name='q']");
  const topic = form.querySelector("select[name='topic']");

  const run = () => {
    const items = applyFilters(search?.value || "", topic?.value || "all");
    renderPostsList(items);
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    run();
  });

  search?.addEventListener("input", run);
  topic?.addEventListener("change", run);

  run();
};
