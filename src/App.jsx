import { useEffect, useMemo, useState } from 'react';
import { AUTHOR, CATEGORIES, POSTS } from './data/posts';
import './App.css';

function App() {
  const [theme, setTheme] = useState('light');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!activePost) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActivePost(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePost]);

  const featuredPost = useMemo(
    () => POSTS.find((post) => post.featured) || POSTS[0],
    [],
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = [
        post.title,
        post.excerpt,
        post.category,
        ...post.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="page-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="brand-monogram">SM</span>
            <span className="brand-text">
              <span className="brand-name">{AUTHOR.name}</span>
              <span className="brand-sub">{AUTHOR.role}</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#articles">Articles</a>
            <a href="#journey">Academic Journey</a>
            <a href="#newsletter">Subscribe</a>
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Research · Operations · Marketing</span>
            <h1 className="hero-title">
              Notes on Logistics, Supply Chains &amp; Market Strategy.
            </h1>
            <p className="hero-desc">{AUTHOR.tagline}</p>

            <div className="hero-actions">
              <a href="#articles" className="btn-primary">
                Explore Articles
              </a>
              <a href="#journey" className="btn-secondary">
                Academic &amp; Career Path
              </a>
            </div>

            <div className="credential-pills">
              {AUTHOR.highlights.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <aside className="author-card" aria-label="Author profile">
            <div className="author-card-top">
              <div className="avatar-circle" aria-hidden="true">
                SM
              </div>
              <div>
                <h2>{AUTHOR.name}</h2>
                <p className="author-tamil">{AUTHOR.tamilName}</p>
              </div>
            </div>
            <p className="author-card-bio">{AUTHOR.bio}</p>
            <div className="author-stats">
              <div>
                <span className="stat-value">PhD</span>
                <span className="stat-label">&amp; Marketing</span>
              </div>
              <div>
                <span className="stat-value">MBA</span>
                <span className="stat-label">Logistics</span>
              </div>
              <div>
                <span className="stat-value">B.Tech</span>
                <span className="stat-label">Engineering</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <main className="main-content">
        <div className="container">
          <p className="section-label">Featured Essay</p>
          <article className="featured-card">
            <div>
              <div className="post-meta">
                <span className="category-badge">{featuredPost.category}</span>
                <span>{featuredPost.date}</span>
                <span>·</span>
                <span>{featuredPost.readTime}</span>
              </div>
              <h2 className="featured-title">{featuredPost.title}</h2>
              <p className="featured-excerpt">{featuredPost.excerpt}</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setActivePost(featuredPost)}
              >
                Read Full Article
              </button>
            </div>

            <div className="takeaways-box">
              <h4>Key Takeaways</h4>
              <ul>
                {featuredPost.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>

          <section id="articles">
            <div className="toolbar">
              <div className="filter-tabs" role="tablist" aria-label="Filter articles by topic">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === category}
                    className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <input
                type="search"
                className="search-input"
                placeholder="Search articles, topics, tags..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                aria-label="Search articles"
              />
            </div>

            {filteredPosts.length > 0 ? (
              <div className="posts-grid">
                {filteredPosts.map((post) => (
                  <article key={post.id} className="post-card">
                    <div>
                      <div className="post-meta">
                        <span className="category-badge">{post.category}</span>
                        <span>{post.date}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="post-title">{post.title}</h3>
                      <p className="post-excerpt">{post.excerpt}</p>
                    </div>

                    <div className="post-footer">
                      <div className="tag-list">
                        {post.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="tag">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="read-link"
                        onClick={() => setActivePost(post)}
                      >
                        Read →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                No articles matched your filter. Try clearing the search or choosing another topic.
              </div>
            )}
          </section>

          <section id="journey" className="journey-section">
            <h2 className="section-heading">Academic &amp; Professional Journey</h2>
            <p className="section-sub">
              Combining engineering fundamentals, logistics management, doctoral research, and practical marketing.
            </p>
            <div className="timeline-grid">
              {AUTHOR.timeline.map((item) => (
                <div key={item.title} className="timeline-card">
                  <span className="timeline-period">{item.period}</span>
                  <h3>{item.title}</h3>
                  <p className="timeline-sub">{item.subtitle}</p>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="newsletter" className="newsletter-box">
            <div className="newsletter-copy">
              <h3>Stay Updated on New Research &amp; Essays</h3>
              <p>
                Occasional notes on supply chain resilience, logistics operations, and marketing strategy.
              </p>
              {subscribed && (
                <p className="subscribe-msg">
                  Thank you for subscribing! You will be notified when new articles are published.
                </p>
              )}
            </div>

            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                aria-label="Email address"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {AUTHOR.name} ({AUTHOR.tamilName}). All rights reserved.
          </span>
          <div className="footer-links">
            <a href="#top">Back to Top</a>
            <a href="#articles">Articles</a>
            <a href="#journey">About</a>
            <a href="#newsletter">Connect</a>
          </div>
        </div>
      </footer>

      {activePost && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-article-title"
          onClick={() => setActivePost(null)}
        >
          <div
            className="article-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-top">
              <div className="post-meta" style={{ marginBottom: 0 }}>
                <span className="category-badge">{activePost.category}</span>
                <span>{activePost.date}</span>
                <span>·</span>
                <span>{activePost.readTime}</span>
              </div>
              <button
                type="button"
                className="close-btn"
                onClick={() => setActivePost(null)}
              >
                Close ✕
              </button>
            </div>

            <h1 id="modal-article-title">{activePost.title}</h1>

            <div className="takeaways-box" style={{ marginBottom: '1.5rem' }}>
              <h4>Key Takeaways</h4>
              <ul>
                {activePost.keyTakeaways.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="article-body">
              {activePost.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="tag-list">
              {activePost.tags.map((tag) => (
                <span key={tag} className="tag">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
