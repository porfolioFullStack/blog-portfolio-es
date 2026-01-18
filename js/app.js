import { initModal } from "./components/modal.js";
import { initNavbar } from "./components/navbar.js";
import { initContactForm } from "./features/contact-form.js";
import { initPostsFilter } from "./features/posts-filter.js";
import { renderHomePosts, renderPostDetail, renderPostsList } from "./features/posts-render.js";
import { posts } from "./data/posts.js";

const init = () => {
  initNavbar();
  initModal();

  renderHomePosts();
  renderPostsList(posts);
  renderPostDetail();
  initPostsFilter();
  initContactForm();
};

document.addEventListener("DOMContentLoaded", init);
