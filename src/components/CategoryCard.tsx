import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: {
    id: string;
    title: string;
    icon: string;
    color: string;
  };
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.id}`}
      className="group block"
    >
      <div className="relative bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
        <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
        
        <div className="relative p-6 text-center">
          <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
            {category.icon}
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
            {category.title}
          </h3>
          
          <p className="text-gray-600 mb-4 text-sm">
            Explore your creativity and showcase your talents
          </p>
          
          <div className="flex items-center justify-center text-purple-600 group-hover:text-pink-600 transition-colors">
            <span className="text-sm font-semibold">Learn More</span>
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;