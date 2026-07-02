import AiSection from "./components/AiSection";
import Cta from "./components/Cta";
import DemoPreview from "./components/DemoPreview";
import Differentiators from "./components/Differentiators";
import Footer from "./components/Footer";
import GettingLive from "./components/GettingLive";
import Governance from "./components/Governance";
import Hero from "./components/Hero";
import Lifecycle from "./components/Lifecycle";
import Nav from "./components/Nav";
import Outcomes from "./components/Outcomes";
import Problem from "./components/Problem";
import Seam from "./components/Seam";
import WhoItsFor from "./components/WhoItsFor";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Problem />
      <WhoItsFor />
      <Lifecycle />
      <Seam />
      <AiSection />
      <Outcomes />
      <Differentiators />
      <Governance />
      <GettingLive />
      <DemoPreview />
      <Cta />
      <Footer />
    </>
  );
}
