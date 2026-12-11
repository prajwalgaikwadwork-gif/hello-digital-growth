import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Capabilities from "./components/Capabilities";
import Work from "./components/Work";
import Process from "./components/Process";
import Why from "./components/Why";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { AUDIENCES, type AudienceId } from "./data";

const initial = (): AudienceId => {
  const v = new URLSearchParams(location.search).get("for");
  return AUDIENCES.find((a) => a.id === v)?.id ?? "store";
};

export default function App() {
  const [audience, setAudience] = useState<AudienceId>(initial);
  useEffect(() => {
    const u = new URL(location.href);
    u.searchParams.set("for", audience);
    history.replaceState(null, "", u);
  }, [audience]);
  return (
    <>
      <Nav />
      <main id="main">
        <Hero audience={audience} onChange={setAudience} />
        <About /><Services /><Capabilities /><Work /><Process /><Why />
        <Contact audience={audience} />
      </main>
      <Footer />
    </>
  );
}
