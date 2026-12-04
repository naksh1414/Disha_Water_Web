import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
    <Header />
    <section className="px-4 py-32 text-center">
      <h1 className="text-4xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for does not exist.</p>
      <Link href="/" className="inline-block px-6 py-3 mt-8 font-medium text-white rounded-full bg-brand-700 hover:bg-brand-800">Back to home</Link>
    </section>
    <Footer />
    </>
  );
}
