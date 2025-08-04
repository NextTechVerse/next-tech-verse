import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Cpu, Bot, ShipIcon as ChipIcon, Rocket, Microscope, Globe } from 'lucide-react';
import ParticleBackground from '../components/ui/ParticleBackground';
import ArticleCard from '../components/common/ArticleCard';
import { api } from '../utils/api';
import { Article } from '../types';

const HomePage: React.FC = () => {
  const [featuredArticles, setFeaturedArticles] = useState<Article[]>([]);
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const articles = await api.articles.getAll();
        
        // Get featured articles (first 3)
        setFeaturedArticles(articles.slice(0, 3));
        
        // Get latest articles (next 6)
        setLatestArticles(articles.slice(3));
      } catch (error) {
        console.error('Failed to fetch articles:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const categories = [
    { name: 'Products', icon: <ChipIcon size={24} className="text-cyber-400" />, path: '/category/products', color: 'from-cyber-500/20 to-cyber-700/20 border-cyber-500/30' },
    { name: 'Innovation', icon: <Rocket size={24} className="text-primary-400" />, path: '/category/innovation', color: 'from-primary-500/20 to-primary-700/20 border-primary-500/30' },
    { name: 'Research', icon: <Microscope size={24} className="text-tech-400" />, path: '/category/research', color: 'from-tech-500/20 to-tech-700/20 border-tech-500/30' },
    { name: 'Technology', icon: <Cpu size={24} className="text-accent-400" />, path: '/category/technology', color: 'from-accent-500/20 to-accent-700/20 border-accent-500/30' },
    { name: 'News', icon: <Globe size={24} className="text-cyber-400" />, path: '/category/news', color: 'from-cyber-500/20 to-cyber-700/20 border-cyber-500/30' },
    { name: 'AI', icon: <Bot size={24} className="text-tech-400" />, path: '/category/ai', color: 'from-tech-500/20 to-tech-700/20 border-tech-500/30' },
  ];

  return (
    <div className="min-h-screen">
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-300 to-white">
              Explore the Future of Technology
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Discover cutting-edge innovations, research breakthroughs, and technological advancements shaping our tomorrow.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/category/technology" className="btn btn-primary">
                Explore Technologies
              </Link>
              <Link to="/category/ai" className="btn btn-outline">
                Discover AI Innovations
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative element */}
        <div className="absolute -right-24 top-32 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -left-24 bottom-0 w-80 h-80 bg-tech-500/10 rounded-full blur-3xl"></div>
      </section>
      
      {/* Categories Section */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-10 text-center">
            Explore <span className="text-primary-400">Categories</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.path}
                className={`p-6 rounded-xl bg-gradient-to-br ${category.color} border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group`}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-gray-900/60">
                    {category.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-1">{category.name}</h3>
                    <div className="flex items-center text-gray-400 group-hover:text-primary-300 transition-colors">
                      <span className="text-sm">Browse articles</span>
                      <ChevronRight size={16} className="ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Articles */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-10">
            Featured <span className="text-primary-400">Insights</span>
          </h2>
          
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {featuredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="featured" />
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Latest Articles */}
      <section className="py-16 relative bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-display font-bold">
              Latest <span className="text-primary-400">Articles</span>
            </h2>
            <Link to="/category/news" className="text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors">
              View all <ChevronRight size={16} />
            </Link>
          </div>
          
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-tech-900/70 to-primary-900/70"></div>
        <div className="absolute inset-0 bg-tech-grid opacity-10"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Stay at the Forefront of Technology
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Sign up to receive personalized article summaries, research highlights, and technology updates directly to your inbox.
            </p>
            <Link to="/login" className="btn btn-primary inline-flex px-8 py-3">
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;