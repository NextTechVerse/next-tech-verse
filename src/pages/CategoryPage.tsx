import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ArticleCard from '../components/common/ArticleCard';
import { api } from '../utils/api';
import { Article } from '../types';

const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      try {
        let articleData;
        
        if (category) {
          articleData = await api.articles.getByCategory(category);
        } else {
          articleData = await api.articles.getAll();
        }
        
        setArticles(articleData);
      } catch (error) {
        console.error('Failed to fetch articles:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, [category]);

  const getCategoryTitle = () => {
    if (!category) return 'All Articles';
    
    // Capitalize category name
    return category.charAt(0).toUpperCase() + category.slice(1);
  };

  const getCategoryDescription = () => {
    const descriptions: Record<string, string> = {
      products: 'Discover the latest innovative products shaping our technological landscape.',
      innovation: 'Explore groundbreaking ideas and innovations pushing the boundaries of possibility.',
      research: 'Dive into cutting-edge research transforming theoretical concepts into practical applications.',
      technology: 'Stay updated on emerging technologies redefining how we interact with the world.',
      news: 'Keep informed with the latest developments in the tech industry.',
      ai: 'Understand how artificial intelligence is revolutionizing every aspect of modern life.',
    };
    
    return descriptions[category || ''] || 'Browse our collection of technology articles and insights.';
  };

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
            {getCategoryTitle()}
          </h1>
          <p className="text-gray-300 text-lg">
            {getCategoryDescription()}
          </p>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-xl text-gray-400">No articles found in this category.</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;