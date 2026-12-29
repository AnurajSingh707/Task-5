(() => {
  const THEME_KEY = "inkwell_theme_v1";
  const PAGE_SIZE = 6;

  let activeCategory = "All";
  let activeTag = "All";
  let searchQuery = "";
  let visibleCount = PAGE_SIZE;

  const featuredEl = document.getElementById("featured-post");
  const categoryPillsEl = document.getElementById("category-pills");
  const tagRowEl = document.getElementById("tag-row");
  const gridEl = document.getElementById("articles-grid");
  const emptyStateEl = document.getElementById("empty-state");
  const resultsCountEl = document.getElementById("results-count");
  const clearFiltersBtn = document.getElementById("clear-filters-btn");
  const loadMoreBtn = document.getElementById("load-more-btn");
  const searchInput = document.getElementById("search-input");

  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterEmail = document.getElementById("newsletter-email");
  const newsletterMsg = document.getElementById("newsletter-msg");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem(THEME_KEY, theme);
  }

  function formatDate(iso) {
    return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function renderFeatured() {
    const post = BLOG_POSTS.find(p => p.featured) || BLOG_POSTS[0];
    featuredEl.innerHTML = `
      <a href="post.html?id=${encodeURIComponent(post.id)}" aria-label="${post.title}">
        <img src="${post.image}" alt="${post.title}" class="featured-img" />
      </a>
      <div class="featured-body">
        <div class="meta-row">
          <span class="cat-badge">${post.category}</span>
          <span>${formatDate(post.date)}</span>
          <span>• ${post.readTime}</span>
        </div>
        <h1><a href="post.html?id=${encodeURIComponent(post.id)}">${post.title}</a></h1>
        <p>${post.excerpt}</p>
        <div>
          <a href="post.html?id=${encodeURIComponent(post.id)}" class="btn btn-primary">Read Article →</a>
        </div>
      </div>
    `;
  }

  function renderCategories() {
    const categories = ["All", ...new Set(BLOG_POSTS.map(p => p.category))];
    categoryPillsEl.innerHTML = categories
      .map(cat => `<button class="pill ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">${cat}</button>`)
      .join("");

    categoryPillsEl.querySelectorAll(".pill").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        visibleCount = PAGE_SIZE;
        renderCategories();
        renderArticles();
      });
    });
  }

  function renderTags() {
    const tags = ["All", ...new Set(BLOG_POSTS.flatMap(p => p.tags))];
    tagRowEl.innerHTML = tags
      .map(tag => `<button class="tag-chip ${tag === activeTag ? "active" : ""}" data-tag="${tag}">#${tag}</button>`)
      .join("");

    tagRowEl.querySelectorAll(".tag-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTag = btn.dataset.tag;
        visibleCount = PAGE_SIZE;
        renderTags();
        renderArticles();
      });
    });
  }

  function getFilteredPosts() {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter(post => {
      const matchCat = activeCategory === "All" || post.category === activeCategory;
      const matchTag = activeTag === "All" || post.tags.includes(activeTag);
      const matchSearch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some(t => t.toLowerCase().includes(q));
      return matchCat && matchTag && matchSearch;
    });
  }

  function renderArticles() {
    const filtered = getFilteredPosts();
    const toShow = filtered.slice(0, visibleCount);

    const hasFilters = activeCategory !== "All" || activeTag !== "All" || searchQuery.trim() !== "";
    clearFiltersBtn.classList.toggle("hidden", !hasFilters);

    resultsCountEl.textContent = `Showing ${toShow.length} of ${filtered.length} articles`;
    emptyStateEl.classList.toggle("hidden", filtered.length > 0);
    loadMoreBtn.classList.toggle("hidden", visibleCount >= filtered.length);

    gridEl.innerHTML = toShow
      .map(
        post => `
        <article class="article-card">
          <a href="post.html?id=${encodeURIComponent(post.id)}">
            <img src="${post.image}" alt="${post.title}" class="card-img" loading="lazy" />
          </a>
          <div class="card-body">
            <div class="meta-row">
              <span class="cat-badge">${post.category}</span>
              <span>${post.readTime}</span>
            </div>
            <h3><a href="post.html?id=${encodeURIComponent(post.id)}">${post.title}</a></h3>
            <p class="card-excerpt">${post.excerpt}</p>
            <div class="card-footer">
              <span>${post.author}</span>
              <span>${formatDate(post.date)}</span>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Event Listeners
  searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    visibleCount = PAGE_SIZE;
    renderArticles();
  });

  clearFiltersBtn.addEventListener("click", () => {
    activeCategory = "All";
    activeTag = "All";
    searchQuery = "";
    searchInput.value = "";
    visibleCount = PAGE_SIZE;
    renderCategories();
    renderTags();
    renderArticles();
  });

  loadMoreBtn.addEventListener("click", () => {
    visibleCount += PAGE_SIZE;
    renderArticles();
  });

  document.querySelectorAll("[data-footer-cat]").forEach(link => {
    link.addEventListener("click", () => {
      activeCategory = link.dataset.footerCat;
      visibleCount = PAGE_SIZE;
      renderCategories();
      renderArticles();
    });
  });

  themeToggle.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    applyTheme(cur === "dark" ? "light" : "dark");
  });

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  newsletterForm.addEventListener("submit", e => {
    e.preventDefault();
    newsletterMsg.textContent = `Thanks for subscribing, ${newsletterEmail.value.trim()}!`;
    newsletterMsg.classList.remove("hidden");
    newsletterForm.reset();
  });

  // Init
  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  renderFeatured();
  renderCategories();
  renderTags();
  renderArticles();
})();
