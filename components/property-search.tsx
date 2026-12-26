"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { budgets, properties, propertyTypes, whatsappLink, type Deal } from "./data";
import { Icon } from "./icons";
import { PropertyGrid } from "./properties";
import { Select } from "./select";

type Filters = { deal: Deal | ""; type: string; location: string; budget: string };
const noFilters: Filters = { deal: "", type: "", location: "", budget: "" };

export function SearchBar({ initial = noFilters }: { initial?: Filters }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Filters & { deal: Deal }>({
    ...initial,
    deal: initial.deal || "Buy",
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const chosen = Object.entries(draft).filter(([, value]) => value);
        router.push(`/properties?${new URLSearchParams(chosen)}#results`);
      }}
      className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-[0_10px_40px_rgba(11,27,58,.16)] lg:flex-row lg:items-center lg:gap-4 lg:px-6"
    >
      <fieldset className="flex rounded-full bg-gray-100">
        <legend className="sr-only">Buy or rent</legend>
        {(["Buy", "Rent"] as const).map((deal) => (
          <label
            key={deal}
            className="btn flex-1 cursor-pointer text-navy has-checked:bg-green has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-gold"
          >
            <input
              type="radio"
              name="deal"
              value={deal}
              checked={draft.deal === deal}
              // Budget ranges differ between buying and renting.
              onChange={() => setDraft({ ...draft, deal, budget: "" })}
              className="sr-only"
            />
            <Icon name={deal === "Buy" ? "home" : "key"} />
            {deal}
          </label>
        ))}
      </fieldset>
      <Select
        label="Property Type"
        placeholder="Select Type"
        value={draft.type}
        options={propertyTypes}
        onChange={(type) => setDraft({ ...draft, type })}
      />
      <Select
        label="Location"
        placeholder="Select Location"
        value={draft.location}
        options={[...new Set(properties.map((p) => p.location))]}
        onChange={(location) => setDraft({ ...draft, location })}
      />
      <Select
        label="Budget"
        placeholder="Select Budget"
        value={draft.budget}
        options={budgets[draft.deal].map((b) => b.label)}
        onChange={(budget) => setDraft({ ...draft, budget })}
      />
      <button type="submit" className="btn btn-green">
        <Icon name="search" />
        Search
      </button>
    </form>
  );
}

/** Search form and matching listings for a given set of filters. */
export function PropertyResults({ filters = noFilters }: { filters?: Filters }) {
  const budget = filters.deal
    ? budgets[filters.deal].find((b) => b.label === filters.budget)
    : undefined;
  const results = properties.filter(
    (p) =>
      (!filters.deal || p.deal === filters.deal) &&
      (!filters.type || p.type === filters.type) &&
      (!filters.location || p.location === filters.location) &&
      (!budget || (p.amount >= budget.min && p.amount < budget.max)),
  );
  const chosen = Object.values(filters).filter(Boolean);

  return (
    <>
      <SearchBar initial={filters} />
      <div id="results" aria-live="polite" className="pt-8">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <p>
            {results.length} {results.length === 1 ? "property" : "properties"}
            {chosen.length > 0 && (
              <>
                {" "}for <strong>{chosen.join(", ")}</strong>
              </>
            )}
          </p>
          {chosen.length > 0 && (
            <Link
              href="/properties#results"
              className="inline-flex min-h-11 items-center font-semibold text-green underline underline-offset-4"
            >
              Clear filters
            </Link>
          )}
        </div>
        {results.length > 0 ? (
          <PropertyGrid items={results} eager />
        ) : (
          <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl bg-white p-8 text-center shadow-sm">
            <p>No listed property matches this search. Tell us what you need and we will look for it.</p>
            <a
              href={whatsappLink(`Hi GMG Realty, I am looking for: ${chosen.join(", ")}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-green"
            >
              <Icon name="whatsapp" />
              Send Requirement
            </a>
          </div>
        )}
      </div>
    </>
  );
}

/** Reads the filters from the URL, so a search can be shared or bookmarked. */
export function PropertyBrowser() {
  const params = useSearchParams();
  const deal = params.get("deal");
  const filters: Filters = {
    deal: deal === "Buy" || deal === "Rent" ? deal : "",
    type: params.get("type") ?? "",
    location: params.get("location") ?? "",
    budget: params.get("budget") ?? "",
  };
  return <PropertyResults key={params.toString()} filters={filters} />;
}
