import { RegistryMeta } from "@/registry/types";

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function filterByQuery<T extends RegistryMeta>(items: T[], query: string): T[] {
  const normalized = normalize(query.trim());
  if (!normalized) return items;

  return items.filter((item) => {
    const haystack = [
      item.name,
      item.description,
      item.category,
      item.tags.join(" "),
      item.slug
    ]
      .join(" ");
    return normalize(haystack).includes(normalized);
  });
}
