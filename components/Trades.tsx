import {
  Armchair,
  Calculator,
  Croissant,
  Dumbbell,
  Flower2,
  Gem,
  PawPrint,
  Rocket,
  Scale,
  Scissors,
  Shirt,
  ShoppingCart,
  Stethoscope,
  Truck,
  Utensils,
} from "lucide-react";
import { Icon } from "./Icon";

const trades = [
  { icon: Utensils, name: "Restaurants" },
  { icon: Flower2, name: "Florists" },
  { icon: Scissors, name: "Salons and barbers" },
  { icon: Stethoscope, name: "Clinics" },
  { icon: Scale, name: "Law firms" },
  { icon: Croissant, name: "Bakeries" },
  { icon: Dumbbell, name: "Gyms" },
  { icon: Gem, name: "Jewelers" },
  { icon: Armchair, name: "Furniture makers" },
  { icon: Calculator, name: "Accountants" },
  { icon: Truck, name: "Food trucks" },
  { icon: PawPrint, name: "Pet clinics" },
  { icon: Shirt, name: "Clothing stores" },
  { icon: ShoppingCart, name: "Grocers" },
  { icon: Rocket, name: "Startups" },
];

export function Trades() {
  return (
    <div className="trades">
      <div className="w">
        <p>Built for the businesses on your street</p>
        <div className="run">
          <ul>
            {/* The list runs twice so the strip can loop without a gap. */}
            {[false, true].map((copy) =>
              trades.map(({ icon, name }) => (
                <li key={`${name}-${copy}`} aria-hidden={copy || undefined}>
                  <Icon as={icon} />
                  {name}
                </li>
              )),
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
