import { Check } from "lucide-react";
import { Icon } from "./Icon";

export function CheckList({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item}>
          <Icon as={Check} />
          {item}
        </li>
      ))}
    </ul>
  );
}
