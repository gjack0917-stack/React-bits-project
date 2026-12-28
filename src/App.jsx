import React from "react";
import PillNav from "./components/PillNav.jsx";
import "./App.css";
import logo from "./assets/react.svg";
import LiquidEther from "./components/LiquidEther.jsx";
import TextType from "./components/TextType.jsx";
import GlassButton from "./components/GlassButton.jsx";
import CardSwap, { Card } from "./components/CardSwap.jsx";

const cards = [
  { title: "✨ sirat.0.2", text: "A new page with fresh ideas. More coming soon." },
  { title: "⚡ What's New", text: "We are building something. Stay tuned for updates." },
  { title: "👋 Say Hello", text: "Have a question or an idea? Send us an email." },
];

const services = [
  { title: "Service One", text: "Details coming soon." },
  { title: "Service Two", text: "Details coming soon." },
  { title: "Customer Support", text: "Email us with your questions." },
];

function App() {
  return (
    <div className="App relative bg-black text-white overflow-x-hidden">
      <PillNav
        logo={logo}
        logoAlt="sirat.0.2"
        items={[
          { label: "Home", href: "#home" },
          { label: "About", href: "#about" },
          { label: "Services", href: "#services" },
          { label: "Contact", href: "#contact" },
        ]}
        activeHref="#home"
        className="custom-nav z-20"
        ease="power2.easeOut"
        baseColor="#000000"
        pillColor="#ffffff"
        hoveredPillTextColor="#ffffff"
        pillTextColor="#000000"
      />

      <section id="home" className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <LiquidEther
            colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
            mouseForce={20}
            cursorSize={100}
            resolution={0.5}
            autoDemo={true}
            autoSpeed={0.5}
            autoIntensity={2.2}
          />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-center md:justify-between min-h-screen px-6 md:px-16 py-24 gap-32 md:gap-12">
          <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-lg">
            <TextType
              className="text-4xl md:text-6xl font-bold text-white mb-6"
              text={["Hi, welcome!", "This is sirat.0.2", "Stay tuned"]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="_"
            />
            <a href="#about">
              <GlassButton />
            </a>
          </div>

          <div className="relative w-[280px] h-[340px]">
            <CardSwap
              width={280}
              height={340}
              cardDistance={30}
              verticalDistance={40}
              delay={3000}
              pauseOnHover={false}
            >
              {cards.map((card) => (
                <Card key={card.title} className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-white">{card.title}</h3>
                  <p className="text-gray-300">{card.text}</p>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </section>

      <section id="about" className="relative z-10 px-6 py-24 text-center max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">About</h2>
        <p className="text-gray-300">
          Welcome to sirat.0.2. This page is just getting started, and more
          details will be added soon.
        </p>
      </section>

      <section id="services" className="relative z-10 px-6 py-24 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center">Services</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/20 bg-white/5 p-6">
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="relative z-10 px-6 py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <a href="mailto:Gjack0917@gmail.com" className="text-purple-300 underline">
          Gjack0917@gmail.com
        </a>
        <p className="text-gray-500 mt-12">© 2026 sirat.0.2</p>
      </section>
    </div>
  );
}

export default App;
