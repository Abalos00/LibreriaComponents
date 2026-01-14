import { RegistryMeta } from "@/registry/types";

export function getAllTags(items: RegistryMeta[]) {
  const tagSet = new Set<string>();
  for (const item of items) {
    for (const tag of item.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
}

export function getAllCategories(items: RegistryMeta[]) {
  const categorySet = new Set<string>();
  for (const item of items) {
    if (item.category) categorySet.add(item.category);
  }
  return Array.from(categorySet).sort((a, b) => a.localeCompare(b));
}

export function filterByTags(items: RegistryMeta[], selected: string[]) {
  if (selected.length === 0) return items;
  const selectedSet = new Set(selected);
  return items.filter((item) => item.tags.some((tag) => selectedSet.has(tag)));
}

export function filterByCategory(items: RegistryMeta[], category: string | null) {
  if (!category) return items;
  return items.filter((item) => item.category === category);
}
