import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CoursesSection } from "./components/CoursesSection";
import { EventsSection } from "./components/EventsSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <CoursesSection />
        <EventsSection />
      </main>
      <Footer />
    </div>
  );
}