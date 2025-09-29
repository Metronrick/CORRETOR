
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';

const BlogView: React.FC = () => {
  return (
    <div>
      <div className="bg-primary text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Nosso Blog</h1>
        <p className="mt-2 text-lg">Dicas, notícias e tendências do mercado imobiliário.</p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map(post => (
            <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
              <img src={post.imageUrl} alt={post.title} className="w-full h-56 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-sm text-gray-500 mb-2">{post.date} por {post.author}</p>
                <h2 className="text-xl font-bold text-primary mb-3 flex-grow">{post.title}</h2>
                <p className="text-gray-600 mb-4">{post.summary}</p>
                <Link to={`/blog/${post.id}`} className="mt-auto self-start text-accent font-semibold hover:text-orange-600 transition duration-300">
                  Leia mais <i className="fas fa-arrow-right ml-1"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogView;
