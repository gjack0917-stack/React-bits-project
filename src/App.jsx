import React from "react";
import PillNav from "./components/PillNav.jsx";
import "./App.css";
import logo from "./assets/react.svg";
import LiquidEther from "./components/LiquidEther.jsx";
import TextType from "./components/TextType.jsx";
import GlassButton from "./components/GlassButton.jsx";
import CardSwap, { Card } from "./components/CardSwap.jsx";

const cards = [
  {
    title: "✨ Crafted Interfaces",
    text: (
      <>
        Every interaction, hover state and transition is designed to make users{" "}
        <em>feel</em> the experience. Pixel-perfect and responsive.
      </>
    ),
  },
  {
    title: "⚡ Frontend Wizardry",
    text: "From React components to Three.js animations, I turn design mockups into living web experiences.",
  },
  {
    title: "🎨 Design That Speaks",
    text: (
      <>
        Color, typography and movement work together to create a visual language
        users <em>feel</em> drawn to.
      </>
    ),
  },
];

function App() {
  return (
    <div className="App flex flex-col min-h-screen relative overflow-hidden bg-black">
      <PillNav
        logo={logo}
        logoAlt="Company Logo"
        items={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Services", href: "/services" },
          { label: "Contact", href: "/contact" },
        ]}
        activeHref="/"
        className="custom-nav z-20"
        ease="power2.easeOut"
        baseColor="#000000"
        pillColor="#ffffff"
        hoveredPillTextColor="#ffffff"
        pillTextColor="#000000"
      />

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
            text={["Hi, welcome!", "I build websites", "Let's create"]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="_"
          />
          <GlassButton />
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
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {card.title}
                </h3>
                <p className="text-gray-300">{card.text}</p>
              </Card>
            ))}
          </CardSwap>
        </div>
      </div>
    </div>
  );
}

export default App;
