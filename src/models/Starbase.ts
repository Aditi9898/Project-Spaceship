import { Fleet } from "./fleet";
import { Starship } from "./starship";
import type { Attackable } from "./attackable";

export class Starbase implements Attackable {
  name: string;
  fleet: Fleet;
  sector: string;

  maxHealth = 500;
  maxDefence = 20;
  currentHealth = this.maxHealth;

  dockedShips: Starship[] = [];

  constructor(name: string, fleet: Fleet, sector: string) {
    this.name = name;
    this.fleet = fleet;
    this.sector = sector;
  }

  get defenceStrength(): number {
    const dockedDefence = this.dockedShips.reduce(
      (sum, ship) => sum + ship.defenceStrength,
      0
    );

    return Math.floor(
      this.maxDefence * (this.currentHealth / this.maxHealth) +
        (dockedDefence * this.dockedShips.length) / this.maxDefence
    );
  }

  dockShip(ship: Starship) {
    this.dockedShips.push(ship);
  }

  takeDamage(amount: number) {
    this.currentHealth -= amount;

    if (this.currentHealth <= 0) {
      console.log(`${this.name} destroyed`);
      this.fleet.removeStarbase(this);
    }
  }
}
