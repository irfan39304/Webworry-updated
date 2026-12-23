/** A short list of points, separated by thin rules. */
export function Points({ items }: { items: string[] }) {
  return (
    <ul className="pts">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
