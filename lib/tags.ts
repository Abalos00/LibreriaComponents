import { RegistryMeta } from "@/registry/types";

export function getAllTags<T extends RegistryMeta>(items: T[]) {
  const tagSet = new Set<string>();
  for (const item of items) {
    for (const tag of item.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

export function getAllCategories<T extends RegistryMeta>(items: T[]) {
  const categorySet = new Set<string>();
  for (const item of items) {
    if (item.category) categorySet.add(item.category);
  }
  return Array.from(categorySet).sort((a, b) => a.localeCompare(b));
}

export function filterByTags<T extends RegistryMeta>(items: T[], selected: string[]) {
  if (selected.length === 0) return items;
  const selectedSet = new Set(selected);
  return items.filter((item) => item.tags.some((tag) => selectedSet.has(tag)));
}

export function filterByCategory<T extends RegistryMeta>(
  items: T[],
  category: string | null
) {
  if (!category) return items;
  return items.filter((item) => item.category === category);
}
