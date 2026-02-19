import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '@/types';
import { Heart, Eye } from 'lucide-react';
import { api } from '@/services/api';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  isFavorite?: boolean;
  onFavoriteChange?: () => void;
  showFavoriteButton?: boolean;
}

export function ProductCard({ 
  product, 
  isFavorite: initialIsFavorite = false, 
  onFavoriteChange,
  showFavoriteButton = true 
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleFavoriteToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      setIsLoading(true);
      if (isFavorite) {
        await api.removeFavorite(product._id);
        setIsFavorite(false);
        toast.success('Removed from favorites');
      } else {
        await api.addFavorite(product._id);
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
      onFavoriteChange?.();
    } catch (error: any) {
      toast.error(error.message || 'Failed to update favorite');
    } finally {
      setIsLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'new': return 'bg-green-100 text-green-800';
      case 'like-new': return 'bg-emerald-100 text-emerald-800';
      case 'good': return 'bg-blue-100 text-blue-800';
      case 'fair': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Link to={`/product/${product._id}`}>
      <div
        className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.title}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          
          {/* Overlay on hover */}
          <div 
            className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex items-center space-x-2 text-white">
              <Eye className="w-5 h-5" />
              <span className="font-medium">View Details</span>
            </div>
          </div>

          {/* Condition Badge */}
          <div className="absolute top-3 left-3">
            <span className={`px-2 py-1 text-xs font-medium rounded-full capitalize ${getConditionColor(product.condition)}`}>
              {product.condition}
            </span>
          </div>

          {/* Favorite Button */}
          {showFavoriteButton && (
            <button
              onClick={handleFavoriteToggle}
              disabled={isLoading}
              className={`absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-md transition-all duration-300 hover:scale-110 ${
                isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart
                className={`w-5 h-5 transition-all duration-300 ${
                  isFavorite ? 'fill-current scale-110' : ''
                }`}
              />
            </button>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-violet-600 transition-colors">
              {product.title}
            </h3>
          </div>

          <p className="text-sm text-gray-500 line-clamp-2 mb-3">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-violet-600">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-gray-400 capitalize">
              {product.category}
            </span>
          </div>

          {/* Seller Info */}
          <div className="mt-3 pt-3 border-t border-gray-100 flex items-center space-x-2">
            {product.seller?.avatar ? (
              <img
                src={product.seller.avatar}
                alt={product.seller.name}
                className="w-6 h-6 rounded-full object-cover"
              />
            ) : (
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-400 to-indigo-400 flex items-center justify-center">
                <span className="text-xs text-white font-medium">
                  {product.seller?.name?.charAt(0) || 'U'}
                </span>
              </div>
            )}
            <span className="text-xs text-gray-500 truncate">
              {product.seller?.name || 'Unknown Seller'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
