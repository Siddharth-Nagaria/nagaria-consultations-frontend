import { useState, useEffect } from 'react';
import { blogAPI } from '../services/api';
import './Blog.css';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await blogAPI.getAll({ published: true });
      setBlogs(response.data);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="blog-page">
      <div className="blog-hero">
        <h1>Our Blog</h1>
        <p>Insights, tips, and industry news from our experts</p>
      </div>

      <div className="blog-container">
        {loading ? (
          <p className="loading">Loading blog posts...</p>
        ) : blogs.length > 0 ? (
          <div className="blog-grid">
            {blogs.map((blog) => (
              <article key={blog._id} className="blog-card">
                <div className="blog-image">
                  <img src={blog.imageUrl} alt={blog.title} />
                  <span className="blog-category">{blog.category}</span>
                </div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span className="blog-author">{blog.author}</span>
                    <span className="blog-date">{formatDate(blog.createdAt)}</span>
                  </div>
                  <h2>{blog.title}</h2>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  <div className="blog-footer">
                    {blog.tags && blog.tags.length > 0 && (
                      <div className="blog-tags">
                        {blog.tags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="tag">#{tag}</span>
                        ))}
                      </div>
                    )}
                    <span className="blog-views">{blog.views} views</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="no-blogs">
            <p>No blog posts available yet.</p>
            <p>Check back soon for updates!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
