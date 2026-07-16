import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { BLOG_POSTS } from '../../data/blogPosts.js'
import Reveal from '../Reveal/Reveal.jsx'
import './BlogPreview.css'

function BlogPreview() {
  const posts = BLOG_POSTS.slice(0, 3)

  return (
    <section className="section section-cream blog-preview">
      <div className="container">
        <Reveal as="div" className="blog-preview-heading">
          <div>
            <p className="eyebrow">Baca Blog Kami</p>
            <h2>Postingan Artikel Seru</h2>
          </div>
          <Link to="/blog" className="link-arrow">
            Lihat Semua Blog <FaArrowRight />
          </Link>
        </Reveal>

        <div className="blog-preview-grid">
          {posts.map((post, index) => (
            <Reveal as="article" className="blog-preview-card" key={post.slug} delay={index * 0.12}>
              <div className="blog-preview-card-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-preview-card-body">
                <div className="blog-preview-tags">
                  {post.tags.map((tag, index) => (
                    <span
                      className={`blog-preview-tag ${index === 0 ? 'blog-preview-tag-dark' : ''}`}
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3>{post.title}</h3>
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
  )
}

export default BlogPreview
