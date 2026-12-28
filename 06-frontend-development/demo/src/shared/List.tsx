import type { Key, ReactNode } from "react";

type ListProps<T> = {
  items: readonly T[];
  getKey: (item: T) => Key;
  children: (item: T) => ReactNode;
  empty?: ReactNode;
};

export function List<T>({ items, getKey, children, empty = null }: ListProps<T>) {
  if (items.length === 0) return <>{empty}</>;
  return (
    <ul>
      {items.map((item) => (
        <li key={getKey(item)}>{children(item)}</li>
      ))}
    </ul>
  );
}
