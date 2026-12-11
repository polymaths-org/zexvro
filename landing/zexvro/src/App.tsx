import { useCallback, useState } from 'react';
import { ScrollProvider } from './components/ScrollProvider';
import { HashScroll } from './components/HashScroll';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Features } from './components/Features';
import { MorphSection } from './components/MorphSection';
import { UseCases } from './components/UseCases';
import { HowItWorks } from './components/HowItWorks';
import { Faq } from './components/Faq';
import { Waitlist } from './components/Waitlist';
import { WaitlistAdmin } from './components/WaitlistAdmin';
import { WaitlistPage } from './components/WaitlistPage';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';

function hasWaitlistSecret(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('secret') || params.get('key') || params.get('')) return true;
  const raw = window.location.search.replace(/^\?/, '');
  if (!raw) return false;
  if (raw.startsWith('=')) return raw.slice(1).split('&')[0].trim().length > 0;
  if (!raw.includes('=')) return raw.split('&')[0].trim().length > 0;
  return false;
}

// The admin list opens only with a secret in the query. /waitlist itself is the public page.
const isWaitlistAdmin = typeof window !== 'undefined' && hasWaitlistSecret();
const isWaitlistPage =
  typeof window !== 'undefined' && window.location.pathname.replace(/\/$/, '') === '/waitlist';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const finishIntro = useCallback(() => setLoaded(true), []);

  if (isWaitlistAdmin) {
    return <WaitlistAdmin />;
  }

  if (isWaitlistPage) {
    return <WaitlistPage />;
  }

  return (
    <>
      {!loaded && <Preloader onDone={finishIntro} />}
      <ScrollProvider>
        <HashScroll ready={loaded} />
        <div inert={!loaded} className="relative min-h-screen bg-black text-white selection:bg-blue-500/30 selection:text-white">
          <div className="grain-overlay" />

          <Navbar ready={loaded} />

          <Hero ready={loaded} />
          <Features />
          <Services />
          <MorphSection />
          <UseCases />
          <HowItWorks />
          <Faq />
          <Waitlist />
          <Footer />
        </div>
      </ScrollProvider>
    </>
  );
}
