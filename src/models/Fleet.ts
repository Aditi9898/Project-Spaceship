import { Starship } from "./starship";
import { Starbase } from "./starbase";
import type { Attackable } from "./attackable";

export class Fleet {
  player: string;
  starships: Starship[] = [];
  starbases: Starbase[] = [];

  constructor(player: string) {
    this.player = player;
  }

  addShip(ship: Starship) {
    this.starships.push(ship);
  }

  addStarbase(base: Starbase) {
    this.starbases.push(base);
  }

  removeShip(ship: Starship) {
    this.starships = this.starships.filter(s => s !== ship);
  }

  removeStarbase(base: Starbase) {
    this.starbases = this.starbases.filter(b => b !== base);
  }

  mobilise(sector: string) {
    this.starships.forEach(ship => ship.moveTo(sector));
  }

  attackTarget(target: Attackable) {
    this.starships.forEach(ship => ship.attack(target));
  }
}
