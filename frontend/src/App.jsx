import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import ContactSection from './components/ContactSection';
import { profile } from './data/profile';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero profile={profile} />
        <Projects />
        <ContactSection />
      </main>
      <footer className="port-footer">
        © {new Date().getFullYear()} {profile.name}. Full Stack Developer.
      </footer>
    </>
  );
}
