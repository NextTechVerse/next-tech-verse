import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Calendar } from 'lucide-react';
import { Article } from '../../types';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'featured';
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, variant = 'default' }) => {
  const { id, title, summary, category, image, publishedAt, tags } = article;
  
  // Format the date
  const formattedDate = new Date(publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  if (variant === 'featured') {
    return (
      <div className="group tech-card overflow-hidden h-full glow-border">
        <div className="relative h-72 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-90"></div>
          <Link
            to={`/category/${category}`}
            className="absolute top-4 left-4 px-3 py-1 rounded-full bg-tech-600/80 text-white text-xs uppercase tracking-wider"
          >
            {category}
          </Link>
        </div>
        <div className="p-6 flex flex-col h-64">
          <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
            <Calendar size={14} />
            <span>{formattedDate}</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-3">
            <Link to={`/article/${id}`} className="hover:text-primary-400 transition-colors">
              {title}
            </Link>
          </h3>
          <p className="text-gray-300 mb-4 line-clamp-3">{summary}</p>
          <div className="mt-auto flex flex-wrap gap-2">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="px-2 py-1 bg-gray-800 text-gray-300 text-xs rounded">
                #{tag}
              </span>
            ))}
          </div>
          <Link 
            to={`/article/${id}`}
            className="mt-4 flex items-center gap-1 text-primary-400 hover:text-primary-300 transition-colors"
          >
            Read more <ExternalLink size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="article-card h-full flex flex-col glow-border group">
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-70"></div>
        <Link
          to={`/category/${category}`}
          className="absolute top-3 left-3 px-2 py-1 rounded-full bg-tech-600/80 text-white text-xs uppercase tracking-wider"
        >
          {category}
        </Link>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-gray-400 text-xs mb-2">
          <Calendar size={12} />
          <span>{formattedDate}</span>
        </div>
        <h3 className="text-lg font-semibold text-white mb-2">
          <Link to={`/article/${id}`} className="hover:text-primary-400 transition-colors">
            {title}
          </Link>
        </h3>
        <p className="text-gray-300 text-sm mb-4 line-clamp-2">{summary}</p>
        <div className="mt-auto flex justify-between items-center">
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 2).map((tag) => (
              <span key={tag} className="px-2 py-0.5 bg-gray-800 text-gray-300 text-xs rounded">
                #{tag}
              </span>
            ))}
          </div>
          <Link 
            to={`/article/${id}`}
            className="text-primary-400 hover:text-primary-300 text-sm flex items-center gap-1 transition-colors"
          >
            Read <ExternalLink size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;