(() => {
  const THEME_KEY = "inkwell_theme_v1";
  const params = new URLSearchParams(window.location.search);
  const postId = params.get("id");
  const post = BLOG_POSTS.find(p => p.id === postId) || BLOG_POSTS[0];
  const COMMENT_KEY = `inkwell_comments_${post.id}_v1`;

  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  const articleEl = document.getElementById("post-article");
  const relatedGridEl = document.getElementById("related-grid");
  const commentsListEl = document.getElementById("comments-list");
  const commentCountEl = document.getElementById("comment-count");
  const commentForm = document.getElementById("comment-form");
  const commentAuthor = document.getElementById("comment-author");
  const commentText = document.getElementById("comment-text");
  const copyFeedback = document.getElementById("copy-feedback");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem(THEME_KEY, theme);
  }

  function formatDate(iso) {
    return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderArticle() {
    document.title = `${post.title} — Inkwell`;
    const bodyHtml = post.content
      .map(block => (block.type === "h2" ? `<h2>${block.text}</h2>` : `<p>${block.text}</p>`))
      .join("");

    articleEl.innerHTML = `
      <div class="meta-row">
        <span class="cat-badge">${post.category}</span>
        <span>${formatDate(post.date)}</span>
        <span>• ${post.readTime}</span>
      </div>
      <h1>${post.title}</h1>
      <p class="meta-row">By <strong>${post.author}</strong></p>
      <img src="${post.image}" alt="${post.title}" class="post-cover" />
      <div class="post-content">${bodyHtml}</div>
      <div class="post-tags">
        ${post.tags.map(t => `<span class="tag-chip">#${t}</span>`).join("")}
      </div>
    `;
  }

  function renderRelated() {
    const related = BLOG_POSTS
      .filter(p => p.id !== post.id && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
      .slice(0, 2);

    relatedGridEl.innerHTML = related
      .map(
        r => `
        <article class="article-card">
          <a href="post.html?id=${encodeURIComponent(r.id)}">
            <img src="${r.image}" alt="${r.title}" class="card-img" loading="lazy" />
          </a>
          <div class="card-body">
            <span class="cat-badge">${r.category}</span>
            <h3><a href="post.html?id=${encodeURIComponent(r.id)}">${r.title}</a></h3>
            <p class="card-excerpt">${r.excerpt}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function loadComments() {
    try {
      return JSON.parse(localStorage.getItem(COMMENT_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveComments(list) {
    localStorage.setItem(COMMENT_KEY, JSON.stringify(list));
  }

  function renderComments() {
    const list = loadComments();
    commentCountEl.textContent = list.length;

    if (list.length === 0) {
      commentsListEl.innerHTML = '<p class="empty-state">No comments yet. Be the first to share a thought!</p>';
      return;
    }

    commentsListEl.innerHTML = list
      .map(
        c => `
        <div class="comment-item">
          <div class="comment-head">
            <strong>${escapeHtml(c.author)}</strong>
            <span>${escapeHtml(c.date)}</span>
          </div>
          <p>${escapeHtml(c.text)}</p>
        </div>
      `
      )
      .join("");
  }

  // Share buttons
  document.getElementById("share-twitter").addEventListener("click", () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(url, "_blank", "noopener");
  });

  document.getElementById("share-linkedin").addEventListener("click", () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`;
    window.open(url, "_blank", "noopener");
  });

  document.getElementById("share-copy").addEventListener("click", () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    copyFeedback.classList.remove("hidden");
    setTimeout(() => copyFeedback.classList.add("hidden"), 2000);
  });

  commentForm.addEventListener("submit", e => {
    e.preventDefault();
    const author = commentAuthor.value.trim();
    const text = commentText.value.trim();
    if (!author || !text) return;

    const list = loadComments();
    list.unshift({
      author,
      text,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    });
    saveComments(list);
    commentForm.reset();
    renderComments();
  });

  themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Init
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  renderArticle();
  renderRelated();
  renderComments();
})();
