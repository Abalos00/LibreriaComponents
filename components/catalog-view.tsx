"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { ComponentCard } from "@/components/component-card";
import { SearchInput } from "@/components/search-input";
import { TagFilter } from "@/components/tag-filter";
import { filterByQuery } from "@/lib/search";
import {
  filterByCategory,
  filterByTags,
  getAllCategories,
  getAllTags
} from "@/lib/tags";
import { registry } from "@/registry";

export function CatalogView({ initialQuery = "" }: { initialQuery?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchParamsString = useMemo(() => searchParams.toString(), [searchParams]);
  const queryFromUrl = searchParams.get("q") ?? initialQuery;

  const [search, setSearch] = useState(queryFromUrl);
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const tags = useMemo(() => getAllTags(registry), []);
  const categories = useMemo(() => getAllCategories(registry), []);

  useEffect(() => {
    setSearch(queryFromUrl);
  }, [queryFromUrl]);

  const updateSearch = (value: string) => {
    setSearch(value);

    const params = new URLSearchParams(searchParamsString);
    if (value) {
      params.set("q", value);
    } else {
      params.delete("q");
    }

    const href = `/catalog${params.toString() ? `?${params.toString()}` : ""}`;
    router.replace(href, { scroll: false });
  };

  const filtered = useMemo(() => {
    const searched = filterByQuery(registry, search);
    const categorized = filterByCategory(searched, activeCategory);
    return filterByTags(categorized, activeTags);
  }, [search, activeTags, activeCategory]);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6">
        <div className="surface-panel p-4">
          <p className="section-label">Buscar</p>
          <div className="mt-3">
            <SearchInput value={search} onChange={updateSearch} />
          </div>
        </div>

        <div className="surface-panel space-y-3 p-4">
          <p className="section-label">Categorías</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              aria-pressed={!activeCategory}
              className={`chip transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                activeCategory
                  ? "opacity-70"
                  : "border-primary/40 bg-primary/10 text-primary"
              }`}
            >
              Todas
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`chip transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  activeCategory === category
                    ? "border-primary/40 bg-primary/10 text-primary"
                    : "opacity-70"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="surface-panel space-y-3 p-4">
          <p className="section-label">Etiquetas</p>
          <TagFilter
            tags={tags}
            active={activeTags}
            onToggle={toggleTag}
            onClear={() => setActiveTags([])}
          />
        </div>
      </aside>

      <div className="space-y-6">
        {activeCategory || activeTags.length > 0 ? (
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            {activeCategory ? (
              <span className="chip border-primary/30 bg-primary/10 text-primary">
                {activeCategory}
              </span>
            ) : null}
            {activeTags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        {filtered.length === 0 ? (
          <div className="surface-panel p-10 text-center text-sm text-muted-foreground">
            No hay componentes que coincidan con los filtros actuales.
          </div>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => (
            <ComponentCard key={item.slug} meta={item} snippet={item.snippet} />
          ))}
        </div>
      </div>
    </div>
  );
}
