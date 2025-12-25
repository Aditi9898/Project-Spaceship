import { Fleet } from "./fleet";
import { Starbase } from "./starbase";
import type { Attackable } from "./attackable";
import { clamp } from "../utils/math";

export class Starship implements Attackable {
  name: string;
  fleet: Fleet;
  sector: string;

  maxCrew = 10;
  maxHealth = 100;
  maxAttack = 30;
  maxDefence = 10;

  currentCrew = this.maxCrew;
  currentHealth = this.maxHealth;

  dockedAt: Starbase | null = null;
  skippedActions = 0;

  constructor(name: string, fleet: Fleet, sector: string) {
    this.name = name;
    this.fleet = fleet;
    this.sector = sector;
  }

  get attackStrength(): number {
    return Math.ceil(this.maxAttack * (this.currentHealth / this.maxHealth));
  }

  get defenceStrength(): number {
    return Math.floor(
      this.maxDefence *
        ((this.currentHealth + this.currentCrew) /
          (this.maxHealth + this.maxCrew))
    );
  }

  private canAct(): boolean {
    if (this.skippedActions > 0) {
      this.skippedActions--;
      console.log(`${this.name} is being repaired — action skipped`);
      return false;
    }
    return true;
  }

  moveTo(sector: string) {
    if (!this.canAct() || this.dockedAt) return;
    this.sector = sector;
    console.log(`${this.name} moved to ${sector}`);
  }

  dock(starbase: Starbase) {
    if (!this.canAct() || this.dockedAt) return;
    if (starbase.fleet !== this.fleet || starbase.sector !== this.sector) return;

    this.dockedAt = starbase;
    starbase.dockShip(this);
    console.log(`${this.name} docked at ${starbase.name}`);
  }

  repair() {
    if (!this.canAct() || !this.dockedAt) return;

    const ratio = this.currentHealth / this.maxHealth;
    if (ratio < 0.25) this.skippedActions = 4;
    else if (ratio < 0.5) this.skippedActions = 3;
    else if (ratio < 0.75) this.skippedActions = 2;
    else this.skippedActions = 1;

    this.currentHealth = this.maxHealth;
    this.currentCrew = this.maxCrew;

    console.log(`${this.name} repaired — skipping ${this.skippedActions} actions`);
  }

  attack(target: Attackable) {
    if (!this.canAct() || this.dockedAt) return;
    if (target.fleet === this.fleet || target.sector !== this.sector) return;

    const damage = Math.max(
      this.attackStrength - target.defenceStrength,
      5
    );

    target.takeDamage(damage);
    console.log(`${this.name} attacked ${target.name} for ${damage}`);
  }

  takeDamage(amount: number) {
    this.currentHealth -= amount;

    const crewLoss = Math.ceil(
      (amount / this.maxHealth) * this.currentCrew
    );
    this.currentCrew = clamp(this.currentCrew - crewLoss, 1);

    if (this.currentHealth <= 0) {
      console.log(`${this.name} destroyed`);
      this.fleet.removeShip(this);
    }
  }
}
