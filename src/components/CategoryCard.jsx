import { motion } from 'framer-motion';

const MotionArticle = motion.article;

export default function CategoryCard({ category }) {
  return (
    <MotionArticle whileHover={{ y: -6, scale: 1.01 }} className="group surface-glass overflow-hidden rounded-2xl">
      <div className="h-40 overflow-hidden">
        <img src={category.image} alt={category.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="space-y-1 p-4">
        <h3 className="font-semibold text-white">{category.title}</h3>
        <p className="text-sm text-zinc-300">{category.description}</p>
      </div>
    </MotionArticle>
  );
}
