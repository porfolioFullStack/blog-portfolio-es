import { posts } from "../data/posts.js";
import { qs } from "../utils/dom.js";

const buildCard = (post) => {
  const coverStyle = post.cover
    ? ` style="background-image: url('${post.cover}')"`
    : "";

  return `
    <article class="post-card">
      <a href="post.html?id=${post.id}" class="card-link">
        <div class="card-media"${coverStyle} aria-label="Portada del post"></div>
        <div class="card-body">
          <p class="card-meta">${post.date} - ${post.topicLabel}</p>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
        </div>
      </a>
    </article>
  `;
};

const buildRow = (post) => `
  <article class="post-row">
    <a href="post.html?id=${post.id}" class="post-row-link">
      <div class="post-row-content">
        <p class="card-meta">${post.date} - ${post.topicLabel}</p>
        <h2>${post.title}</h2>
        <p>${post.excerpt}</p>
      </div>
      <span class="post-row-arrow" aria-hidden="true">-></span>
    </a>
  </article>
`;

export const renderHomePosts = () => {
  const grid = qs(".page-home .card-grid");
  if (!grid) return;
  grid.innerHTML = posts.slice(0, 3).map(buildCard).join("");
};

export const renderPostsList = (items) => {
  const list = qs(".page-posts .post-list");
  if (!list) return;

  if (!items.length) {
    list.innerHTML = '<p class="empty-state">No se encontraron posts.</p>';
    return;
  }

  list.innerHTML = items.map(buildRow).join("");
};

export const renderRelatedPosts = (currentId) => {
  const grid = qs(".page-post .card-grid");
  if (!grid) return;

  const related = posts.filter((post) => post.id !== currentId).slice(0, 2);
  grid.innerHTML = related.map(buildCard).join("");
};

export const renderPostDetail = () => {
  const page = qs(".page-post");
  if (!page) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || posts[0]?.id;
  const post = posts.find((item) => item.id === id) || posts[0];

  const meta = qs(".post-header .card-meta");
  const title = qs(".post-header h1");
  const lead = qs(".post-header .lead");
  const cover = qs(".post-cover");

  if (meta) meta.textContent = `${post.date} - ${post.topicLabel}`;
  if (title) title.textContent = post.title;
  if (lead) lead.textContent = post.lead;
  if (cover && post.cover) {
    cover.style.backgroundImage = `url('${post.cover}')`;
    cover.style.backgroundSize = "cover";
    cover.style.backgroundPosition = "center";
  }

  renderRelatedPosts(post.id);
};
