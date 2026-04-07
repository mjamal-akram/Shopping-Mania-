import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import useCart from '../context/useCart';

export default function CartPage() {
  const { cartItems, subtotal, shipping, tax, total, updateQuantity, removeFromCart } = useCart();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <h1 className="mb-8 text-3xl font-bold">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-10 text-center">
          <p className="text-zinc-400">Your cart is empty.</p>
          <Link to="/products" className="mt-4 inline-block text-orange-400">Browse products</Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {cartItems.map((item) => (
              <article key={item.id} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-zinc-900/80 p-4 md:flex-row md:items-center">
                <img src={item.images[0]} alt={item.title} className="h-24 w-24 rounded-xl object-cover" />
                <div className="flex-1">
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="text-sm text-zinc-400">${item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="rounded-full border border-white/20 p-2" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button className="rounded-full border border-white/20 p-2" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Plus size={14} />
                  </button>
                </div>
                <button className="rounded-full border border-red-500/50 p-2 text-red-400" onClick={() => removeFromCart(item.id)}>
                  <Trash2 size={14} />
                </button>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-white/10 bg-zinc-900/80 p-5">
            <h3 className="mb-4 text-lg font-semibold">Summary</h3>
            <div className="space-y-2 text-sm text-zinc-300">
              <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
              <div className="mt-3 flex justify-between border-t border-white/10 pt-3 text-base font-semibold text-white"><span>Total</span><span>${total.toFixed(2)}</span></div>
            </div>
            <Link to="/checkout" className="mt-5 block">
              <Button className="w-full">Proceed to Checkout</Button>
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}

