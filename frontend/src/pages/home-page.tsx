import About from "../components/home/about";
import Articles from "../components/home/articles";
import Groups from "../components/home/groups";
import Hero from "../components/home/hero";
import Material from "../components/home/material";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Material />
      <Groups />
      <Articles />
      <About />
    </>
  );
}
