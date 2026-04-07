export default function Input({ className = '', ...props }) {
  return (
    <input
      className={`w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition focus:border-orange-500 ${className}`}
      {...props}
    />
  );
}

