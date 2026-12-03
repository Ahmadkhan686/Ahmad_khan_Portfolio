export function TechnologyList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-stroke px-2.5 py-1 text-xs text-content-soft"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
