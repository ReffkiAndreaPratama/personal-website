import { AnimatedCursor } from "./components/AnimatedCursor";
import { BackToTop } from "./components/BackToTop";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { ParticleBackground } from "./components/ParticleBackground";
import { ScrollProgress } from "./components/ScrollProgress";
import { Footer } from "./components/Footer";
import { ThemeProvider } from "./context/ThemeContext";
import Home from "./pages/Home";

export default function App() {
  return (
    <ThemeProvider>
      <LoadingScreen />
      <div className="relative min-h-screen overflow-x-hidden">
        <ParticleBackground />
        <AnimatedCursor />
        <ScrollProgress />
        <Navbar />
        <main className="relative z-10">
          <Home />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}
