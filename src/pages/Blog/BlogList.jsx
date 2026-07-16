import { Link } from 'react-router-dom'
import { FaArrowRight, FaCalendarAlt, FaUser } from 'react-icons/fa'
import PageShell from '../../components/PageShell/PageShell.jsx'
import PageBanner from '../../components/PageBanner/PageBanner.jsx'
import Reveal from '../../components/Reveal/Reveal.jsx'
import { BLOG_POSTS } from '../../data/blogPosts.js'
import './Blog.css'

function BlogList() {
  return (
    <PageShell>
      <PageBanner eyebrow="Baca Blog Kami" title="Postingan Artikel Seru" breadcrumb="Blog" />

      <section className="section section-cream blog-list">
        <div className="container">
          <div className="blog-list-grid">
            {BLOG_POSTS.map((post, index) => (
              <Reveal
                as="article"
                className="blog-list-card"
                key={post.slug}
                delay={Math.min(index * 0.08, 0.32)}
              >
                <Link to={`/blog/${post.slug}`} className="blog-list-card-image">
                  <img src={post.image} alt={post.title} />
                </Link>
                <div className="blog-list-card-body">
                  <div className="blog-list-tags">
                    {post.tags.map((tag, index) => (
                      <span
                        className={`blog-list-tag ${index === 0 ? 'blog-list-tag-dark' : ''}`}
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <div className="blog-list-meta">
                    <span>
                      <FaUser /> {post.author}
                    </span>
                    <span>
                      <FaCalendarAlt /> {post.date}
                    </span>
                  </div>
                  <p>{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="link-arrow">
                    Baca Artikel <FaArrowRight />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  )
}

export default BlogList
