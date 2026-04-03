"use client";

import { useMemo, useState } from "react";

import { GameCard } from "@/components/shared/game-card";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import type { Game } from "@/lib/data/types";

const filterOptions = ["All", "MOBA", "Battle Royale", "FPS", "RPG"] as const;

export function CatalogBrowser({ games }: { games: Game[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filterOptions)[number]>("All");

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesQuery =
        query.length === 0 ||
        game.name.toLowerCase().includes(query.toLowerCase()) ||
        game.shortName.toLowerCase().includes(query.toLowerCase()) ||
        game.tagline.toLowerCase().includes(query.toLowerCase());
      const matchesFilter = filter === "All" || game.category === filter;
      return matchesQuery && matchesFilter;
    });
  }, [filter, games, query]);

  return (
    <div className="space-y-5">
      <div className="surface p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr,auto] lg:items-center">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search games, packs, or titles"
          />
          <div className="thin-scrollbar flex gap-2 overflow-x-auto pb-1">
            {filterOptions.map((option) => (
              <button key={option} type="button" onClick={() => setFilter(option)}>
                <Chip active={filter === option}>{option}</Chip>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 laptop:grid-cols-4">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
      {filteredGames.length === 0 ? (
        <div className="surface p-8 text-center">
          <h3 className="text-lg">No games matched.</h3>
          <p className="mt-2">Try a different search or clear the category filter.</p>
        </div>
      ) : null}
    </div>
  );
}
