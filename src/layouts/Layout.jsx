import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen text-white transition-colors duration-300 light:text-[#111]">
      <Navbar />
      <main className="section-grid">{children}</main>
      <Footer />
    </div>
  );
}
