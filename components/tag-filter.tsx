"use client";

import { Button } from "@/components/ui/button";

type TagFilterProps = {
  tags: string[];
  active: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
};

export function TagFilter({ tags, active, onToggle, onClear }: TagFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((tag) => {
        const isActive = active.includes(tag);
        return (
          <Button
            key={tag}
            variant={isActive ? "default" : "outline"}
            size="sm"
            className="rounded-full text-xs"
            aria-pressed={isActive}
            onClick={() => onToggle(tag)}
          >
            {tag}
          </Button>
        );
      })}
      {active.length > 0 ? (
        <Button variant="ghost" size="sm" onClick={onClear}>
          Limpiar
        </Button>
      ) : null}
    </div>
  );
}
