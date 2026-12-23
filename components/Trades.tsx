const trades = [
  "Restaurants",
  "Florists",
  "Salons and barbers",
  "Clinics",
  "Law firms",
  "Bakeries",
  "Gyms",
  "Jewelers",
  "Furniture makers",
  "Accountants",
  "Food trucks",
  "Pet clinics",
  "Clothing stores",
  "Grocers",
  "Startups",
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
              trades.map((name) => (
                <li key={`${name}-${copy}`} aria-hidden={copy || undefined}>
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
