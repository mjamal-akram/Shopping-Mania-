import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { categories } from '../data/mockData';

const MotionArticle = motion.article;

const plannedCategories = [
  {
    id: 'future-kitchen',
    title: 'Kitchen Appliances',
    description: 'Coming soon: smart kitchen tools and home appliances.',
  },
  {
    id: 'future-clothing',
    title: 'Clothing',
    description: 'Coming soon: everyday wear, street styles, and premium outfits.',
  },
];

export default function CategoriesPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <SectionTitle
        eyebrow="Browse"
        title="Shop By Category"
        description="Choose a category to instantly filter products. This structure is ready for future category expansion."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <MotionArticle key={category.id} whileHover={{ y: -6 }} className="surface-glass overflow-hidden rounded-2xl">
            <div className="h-40 overflow-hidden">
              <img src={category.image} alt={category.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
            </div>
            <div className="space-y-3 p-4">
              <h3 className="text-lg font-semibold text-white">{category.title}</h3>
              <p className="text-sm text-zinc-300">{category.description}</p>
              <Link
                to={`/products?category=${encodeURIComponent(category.title)}`}
                className="inline-flex items-center rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                View Products
              </Link>
            </div>
          </MotionArticle>
        ))}
      </div>

      <div className="mt-12">
        <SectionTitle
          eyebrow="Planned"
          title="Upcoming Categories"
          description="These are placeholders for your next expansion and can be activated with real data later."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {plannedCategories.map((category) => (
            <article key={category.id} className="surface-glass rounded-2xl border border-dashed border-white/20 p-5">
              <p className="text-lg font-semibold text-white">{category.title}</p>
              <p className="mt-2 text-sm text-zinc-300">{category.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
