import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Button from './Button';

const MotionArticle = motion.article;

export default function ProductCard({ product, onQuickView, onAddToCart, compact = false }) {
  const [imageSrc, setImageSrc] = useState(product.images[0]);

  const handleImageError = () => {
    if (imageSrc !== product.images[1] && product.images[1]) {
      setImageSrc(product.images[1]);
      return;
    }

    setImageSrc(
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    );
  };

  return (
    <MotionArticle whileHover={{ y: -8 }} className="group surface-glass flex h-full flex-col overflow-hidden rounded-2xl">
      <div className={`relative overflow-hidden ${compact ? 'h-48' : 'h-56'}`}>
        <img
          src={imageSrc}
          alt={product.title}
          onError={handleImageError}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-2.5 py-1 text-xs font-medium text-white">{product.badge}</span>
        <button type="button" className="absolute right-3 top-3 rounded-full border border-white/30 bg-black/40 p-2 text-white transition hover:border-orange-500 hover:text-orange-400" aria-label="Add to wishlist">
          <Heart size={14} />
        </button>
      </div>
      <div className="flex flex-1 flex-col space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/products/${product.id}`} className="min-h-[3.5rem] font-semibold text-white transition hover:text-orange-400">{product.title}</Link>
          <p className="font-semibold text-orange-400">${product.price}</p>
        </div>
        <p className="text-sm text-zinc-300">{product.category}</p>
        <div className="flex items-center gap-1 text-sm text-zinc-300"><Star size={14} className="fill-orange-500 text-orange-500" /><span>{product.rating}</span></div>
        <div className="mt-auto flex gap-2">
          <Button className="flex-1" onClick={() => onAddToCart(product)}><ShoppingBag size={16} className="mr-2" /> Add</Button>
          <Button variant="ghost" className="px-4" onClick={() => onQuickView(product)}>Quick</Button>
        </div>
      </div>
    </MotionArticle>
  );
}
