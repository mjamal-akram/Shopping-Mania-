import Button from '../components/Button';
import Input from '../components/Input';
import useCart from '../context/useCart';

export default function CheckoutPage() {
  const { cartItems, subtotal, shipping, tax, total } = useCart();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6">
      <h1 className="mb-8 text-3xl font-bold">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <form className="space-y-6 rounded-2xl border border-white/10 bg-zinc-900/80 p-6 lg:col-span-2">
          <div>
            <h2 className="mb-4 text-lg font-semibold">Shipping Details</h2>
            <div className="grid gap-3 md:grid-cols-2">
              <Input placeholder="First Name" />
              <Input placeholder="Last Name" />
              <Input placeholder="Email" type="email" className="md:col-span-2" />
              <Input placeholder="Address" className="md:col-span-2" />
              <Input placeholder="City" />
              <Input placeholder="Postal Code" />
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold">Payment (UI Only)</h2>
            <div className="grid gap-3">
              <Input placeholder="Cardholder Name" />
              <Input placeholder="Card Number" />
              <div className="grid gap-3 md:grid-cols-2">
                <Input placeholder="MM/YY" />
                <Input placeholder="CVV" />
              </div>
            </div>
          </div>

          <Button type="button">Place Order</Button>
        </form>

        <aside className="h-fit rounded-2xl border border-white/10 bg-zinc-900/80 p-6">
          <h3 className="mb-4 text-lg font-semibold">Order Summary</h3>
          <div className="space-y-3 text-sm text-zinc-300">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>{item.title} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-base font-semibold text-orange-400"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </aside>
      </div>
    </section>
  );
}

