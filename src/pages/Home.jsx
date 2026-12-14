import { Navbar } from "../components/NavBar";
import { Main } from "../components/Main";
import { Footer } from "../components/Footer";

export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Theme Toggle */}
      <ThemeToggle />
      {/* Background Effects */}
      <StarBackground />

      {/* Navbar */}
      <Navbar />
      {/* Main Content */}
        <main>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};