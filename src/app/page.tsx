import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Gallery } from "@/components/Gallery"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <section id="gallery" className="flex-1 py-12 px-4 sm:px-6 lg:px-8 max-w-7xl w-full mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-slate-950 dark:text-slate-50">
          2017 Cebu Photo Gallery
        </h2>
        <Gallery />
      </section>
      <Footer />
    </main>
  )
}
