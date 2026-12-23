import Navbar from "./components/layout/Navbar";
import Hero from "./components/layout/Hero";

export default function App() {
  return (
    // Fragment: <> </> lets us return many items without an extra <div>
    <>
      <Navbar />
      <Hero />
    </>
  );
}