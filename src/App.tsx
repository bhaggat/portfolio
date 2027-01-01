import { useSyncExternalStore } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Approach from "./components/Approach";
import Services from "./components/Services";
import TechStack from "./components/TechStack";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Background3D from "./components/3d/Background3D";
import SuratServicePage from "./components/SuratServicePage";
import {
  homeFaqs,
  normalizePathname,
  suratLandingPages,
  type AppRoute,
} from "./constants/suratSeo";
import "./App.css";

const emptySubscribe = () => () => {};

interface AppProps {
  pathname?: string;
}

function App({ pathname }: AppProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const resolvedRoute: AppRoute = normalizePathname(
    pathname ?? (isClient ? window.location.pathname : "/"),
  );

  const isHome = resolvedRoute === "/";

  return (
    <div className="app-container">
      {isClient && <Background3D />}
      <Header currentRoute={resolvedRoute} />
      <main>
        {isHome ? (
          <>
            <Hero />
            <Services />
            <Approach />
            <TechStack />
            <Skills />
            <Experience />
            <Projects />
            <Education />
            <FAQ items={homeFaqs} />
            <Contact />
          </>
        ) : (
          <SuratServicePage config={suratLandingPages[resolvedRoute]} />
        )}
      </main>
      <Footer />
      {isClient && <ScrollToTop />}
    </div>
  );
}

export default App;
