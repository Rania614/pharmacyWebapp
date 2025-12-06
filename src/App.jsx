import { useState } from "react";
import Header from "./componant/header.jsx";
import Hero from "./componant/hero.jsx";
import About from "./componant/About.jsx";
// import Service from "./componant/service.jsx";
// import Portfolio from "./componant/portoflio.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Header />
      <Hero />
      <About />
    </div>
  );
}

export default App;
