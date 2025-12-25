import { useEffect } from "react";
import { Fleet } from "./models/fleet";
import { Starship } from "./models/starship";
import { Starbase } from "./models/starbase";
import "./App.css"

export default function App() {
  useEffect(() => {
    console.log("=== Project Spaceship Simulation ===");

    const fleet1 = new Fleet("Player 1");
    const fleet2 = new Fleet("Player 2");

    const base1 = new Starbase("P1 Base", fleet1, "Sector 1");
    const base2 = new Starbase("P2 Base", fleet2, "Sector 2");

    fleet1.addStarbase(base1);
    fleet2.addStarbase(base2);

    for (let i = 1; i <= 3; i++) {
      fleet1.addShip(new Starship(`P1 Ship ${i}`, fleet1, "Sector 1"));
      fleet2.addShip(new Starship(`P2 Ship ${i}`, fleet2, "Sector 2"));
    }

    fleet1.mobilise("Sector 2");

    fleet2.starships[1].dock(base2);
    fleet2.starships[2].dock(base2);

    fleet1.starships[0].attack(fleet2.starships[0]);
    fleet1.starships[0].attack(fleet2.starships[0]);

    fleet2.starships[0].dock(base2);
    fleet2.starships[0].repair();

    while (fleet2.starbases.length > 0) {
      fleet1.attackTarget(base2);
    }

    console.log("=== Simulation Complete ===");
  }, []);

  return (
    <div className="spaceship">
      <div className="mainProject">
      Project Spaceship
      </div>
      <div className="languageUsed">Language used is React + TypeScript + OOP</div>
      <div className="para">Plaese Check the console for simulation output.</div>
    </div>
  );
}
