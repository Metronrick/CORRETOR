
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import NotFoundView from './NotFoundView';

const BlogPostView: React.FC = () => {
  const { id } = useParams();
  const post = BLOG_POSTS.find(p => p.id === parseInt(id || '0'));

  if (!post) {
    return <NotFoundView />;
  }

  return (
    <div className="bg-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <Link to="/blog" className="text-accent hover:text-orange-600 font-semibold mb-8 inline-block">
            <i className="fas fa-arrow-left mr-2"></i> Voltar para o Blog
          </Link>
          <h1 className="text-4xl font-extrabold text-primary mb-4">{post.title}</h1>
          <p className="text-gray-500 mb-6">
            Por {post.author} | Publicado em {post.date}
          </p>
          <img src={post.imageUrl} alt={post.title} className="w-full h-auto max-h-96 object-cover rounded-lg shadow-lg mb-8" />
          <div className="prose lg:prose-xl max-w-none text-gray-700 whitespace-pre-line">
            {post.content}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostView;
