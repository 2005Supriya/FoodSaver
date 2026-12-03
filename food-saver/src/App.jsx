import { useState, useEffect } from "react";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Problem from "./components/Problem/Problem";
import Features from "./components/Features/Features";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import Statitics from "./components/Statitics/Statitics";
import Footer from "./components/Footer/Footer";
import Contact from "./components/Contact/Contact";
import AddFood from "./pages/AddFood/AddFood";
import Testimonials from "./components/Testimonials/Testimonials";
import Dashboard from "./components/Dashboard/Dashboard";
import RecipeSuggestions from "./components/RecipeSuggestions/RecipeSuggestions";

function App() {

  const [foods, setFoods] = useState(() => {
    const data = localStorage.getItem("foods");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("foods", JSON.stringify(foods));
  }, [foods]);

  return (
    <>
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      <HowItWorks />
      <Statitics />
      <Testimonials />
      <Contact />

      <AddFood foods={foods} setFoods={setFoods} />

      <Dashboard foods={foods} />

      <RecipeSuggestions foods={foods} />

      <Footer />
    </>
  );
}

export default App;