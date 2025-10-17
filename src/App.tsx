import Background from "./components/background";
import { About } from "./components/about";
import { Activities } from "./components/activities";
import { Contribution } from "./components/contributions";
import { Footer } from "./components/footer";
import { Hero } from "./components/hero";
import { Navbar } from "./components/navbar";
import { Objectives } from "./components/objective";
import { Team } from "./components/team";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Background />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Objectives />
          <Team />
          <Activities />
          <Contribution />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;


// import { About } from "./components/about";
// import { Activities } from "./components/activities";
// import { Contribution } from "./components/contributions";
// import { Footer } from "./components/footer";
// import { Hero } from "./components/hero";
// import { Navbar } from "./components/navbar";
// import { Objectives } from "./components/objective";
// import { Team } from "./components/team";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <main>
//         <Hero />
//         <About />
//         <Objectives />
//         <Team />
//         <Activities />
//         <Contribution />
//       </main>
//       <Footer />
//     </>
//   );
// }

// export default App;
