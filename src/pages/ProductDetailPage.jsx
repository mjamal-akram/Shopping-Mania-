import { useMemo, useState } from 'react';
import { Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import useCart from '../context/useCart';
import { products } from '../data/mockData';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((item) => item.id === id);
  const [activeImage, setActiveImage] = useState(product?.images?.[0]);

  const related = useMemo(() => {
    if (!product) return [];
    return products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16 text-center md:px-6">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-orange-400">Back to products</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <img src={activeImage} alt={product.title} className="h-[400px] w-full rounded-3xl object-cover" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            {product.images.map((image) => (
              <button key={image} onClick={() => setActiveImage(image)} className="overflow-hidden rounded-xl border border-white/10">
                <img src={image} alt={product.title} className="h-28 w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.3em] text-orange-400">{product.category}</p>
          <h1 className="text-3xl font-bold md:text-4xl">{product.title}</h1>
          <div className="flex items-center gap-2 text-sm text-zinc-300">
            <Star size={16} className="fill-orange-500 text-orange-500" /> {product.rating}
          </div>
          <p className="text-3xl font-bold text-orange-500">${product.price}</p>
          <p className="text-zinc-400">{product.description}</p>
          <Button onClick={() => addToCart(product)}>Add to Cart</Button>
        </div>
      </div>

      <div className="mt-16">
        <SectionTitle title="Related Products" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onQuickView={() => {}}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

