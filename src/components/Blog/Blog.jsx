import { FaArrowRight } from 'react-icons/fa'
import { IMAGES } from '../../data/images.js'
import './Blog.css'

const POSTS = [
  {
    image: IMAGES.blogSofaMonstera,
    tags: ['General', 'Modern'],
    title: 'Kamar Terbaik Kebanggaan Keluarga',
    excerpt: 'Pastinya keluarga pada pengen dong punya Rumah idaman yang bi..',
  },
  {
    image: IMAGES.blogPatio,
    tags: ['Nyaman', 'Elegan'],
    title: '10 Apartemen Paling Nyaman Di Indonesia',
    excerpt: 'Indonesia adalah negara yang punya alam yang indah sekali di sel..',
  },
  {
    image: IMAGES.blogCurtains,
    tags: ['Sunyi', 'Adem'],
    title: 'Apartemen Terbaik Di Tengah Kota Jakarta',
    excerpt: 'Kamu tau dong kota jakarta itu tempatnya panas banget, kalau ka..',
  },
]

function Blog() {
  return (
    <section className="section section-cream blog" id="blog">
      <div className="container">
        <div className="blog-heading">
          <div>
            <p className="eyebrow">Baca Blog Kami</p>
            <h2>Postingan Artikel Seru</h2>
          </div>
          <a href="#blog" className="link-arrow">
            Lihat Semua Blog <FaArrowRight />
          </a>
        </div>

        <div className="blog-grid">
          {POSTS.map((post) => (
            <article className="blog-card" key={post.title}>
              <div className="blog-card-image">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-card-body">
                <div className="blog-tags">
                  {post.tags.map((tag, index) => (
                    <span
                      className={`blog-tag ${index === 0 ? 'blog-tag-dark' : ''}`}
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <a href="#blog" className="link-arrow">
                  Baca Artikel <FaArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog
