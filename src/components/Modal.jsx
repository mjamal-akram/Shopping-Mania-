import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Button from './Button';

const MotionDiv = motion.div;

export default function Modal({ isOpen, onClose, product, onAddToCart }) {
  return (
    <AnimatePresence>
      {isOpen && product ? (
        <MotionDiv
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <MotionDiv
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-950"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <h3 className="font-semibold text-white">Quick View</h3>
              <button type="button" onClick={onClose} className="rounded-full p-2 text-zinc-300 hover:bg-white/10">
                <X size={16} />
              </button>
            </div>
            <div className="grid gap-4 p-4 md:grid-cols-2">
              <img src={product.images[0]} alt={product.title} className="h-64 w-full rounded-xl object-cover" />
              <div className="space-y-4">
                <h4 className="text-xl font-semibold text-white">{product.title}</h4>
                <p className="text-sm text-zinc-400">{product.description}</p>
                <p className="text-2xl font-bold text-orange-400">${product.price}</p>
                <Button onClick={() => onAddToCart(product)}>Add to Cart</Button>
              </div>
            </div>
          </MotionDiv>
        </MotionDiv>
      ) : null}
    </AnimatePresence>
  );
}

