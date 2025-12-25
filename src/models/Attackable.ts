import { Fleet } from "./fleet";

export interface Attackable {
  name: string;
  fleet: Fleet;
  sector: string;
  defenceStrength: number;
  takeDamage(amount: number): void;
}
