import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import CategoryCard from '../components/CategoryCard';
import Modal from '../components/Modal';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import useCart from '../context/useCart';
import { categories, products, testimonials } from '../data/mockData';

const MotionDiv = motion.div;

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function HomePage() {
  const [quickView, setQuickView] = useState(null);
  const { addToCart } = useCart();

  const featuredProducts = useMemo(() => products.slice(0, 5), []);
  const trendingProducts = useMemo(() => [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4), []);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,106,0,0.16),transparent_38%),radial-gradient(circle_at_82%_14%,rgba(255,189,89,0.15),transparent_34%),linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.01))]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:46px_46px] opacity-25" />
        <motion.div
          className="absolute -left-16 top-8 h-72 w-72 rounded-full bg-orange-500/20 blur-[110px]"
          animate={{ x: [0, 18, 0], y: [0, -10, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-0 top-0 h-80 w-80 rounded-full bg-amber-300/15 blur-[130px]"
          animate={{ x: [0, -20, 0], y: [0, 12, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        <MotionDiv
          className="relative mx-auto my-8 grid max-w-7xl gap-8 rounded-[2rem] border border-white/15 bg-white/5 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:my-12 md:grid-cols-2 md:items-center md:p-8"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <MotionDiv variants={item} className="space-y-6 p-2 md:p-4">
            <p className="text-xs uppercase tracking-[0.35em] text-orange-400">Performance Tech Drop</p>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Built For Speed,
              <span className="block bg-gradient-to-r from-orange-300 via-orange-500 to-amber-500 bg-clip-text text-transparent">Powered For Work</span>
            </h1>
            <p className="max-w-xl text-sm text-zinc-300 md:text-base">
              Shop laptops and core computer hardware with reliable performance, clean pricing, and fast delivery.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products"><Button>Shop Now <ArrowRight size={16} className="ml-2" /></Button></Link>
              <Button variant="ghost">Explore Collection</Button>
            </div>
          </MotionDiv>

          <MotionDiv variants={item}>
            <div className="surface-glass relative overflow-hidden rounded-[1.6rem] p-3 shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
              <img
                src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80"
                alt="Laptop and computer setup"
                className="h-[460px] w-full rounded-[1.4rem] object-cover"
              />
              <div className="absolute bottom-8 left-8 rounded-2xl border border-white/20 bg-black/35 px-5 py-4 backdrop-blur-xl">
                <p className="text-xs tracking-[0.2em] text-orange-300">EXCLUSIVE CATALOG</p>
                <p className="mt-1 font-semibold text-white">1,200+ premium picks</p>
              </div>
            </div>
          </MotionDiv>
        </MotionDiv>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <SectionTitle eyebrow="Featured" title="Top Picks For You" description="Handpicked best sellers with premium build and standout aesthetics." />
        <MotionDiv className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {featuredProducts.map((product) => (
            <MotionDiv variants={item} key={product.id}>
              <ProductCard product={product} compact onQuickView={setQuickView} onAddToCart={addToCart} />
            </MotionDiv>
          ))}
        </MotionDiv>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <SectionTitle eyebrow="Categories" title="Shop By Vibe" description="From smart tech to streetwear, discover your perfect category." />
        <MotionDiv className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {categories.map((category) => (
            <MotionDiv variants={item} key={category.id}><CategoryCard category={category} /></MotionDiv>
          ))}
        </MotionDiv>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <SectionTitle eyebrow="Trending" title="Most Loved Products" />
        <MotionDiv className="grid gap-5 md:grid-cols-2 lg:grid-cols-4" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {trendingProducts.map((product) => (
            <MotionDiv variants={item} key={product.id}><ProductCard product={product} onQuickView={setQuickView} onAddToCart={addToCart} /></MotionDiv>
          ))}
        </MotionDiv>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="surface-glass rounded-3xl p-8">
          <SectionTitle eyebrow="Why Us" title="A Shopping Experience That Feels Cinematic" description="Fast shipping, easy returns, and concierge-level support wrapped in a clean premium interface." />
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <p className="text-sm text-zinc-300">"{item.quote}"</p>
                <p className="mt-4 text-sm font-semibold text-white">{item.name}</p>
                <p className="text-xs text-zinc-500">{item.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Modal isOpen={Boolean(quickView)} product={quickView} onClose={() => setQuickView(null)} onAddToCart={addToCart} />
    </div>
  );
}
