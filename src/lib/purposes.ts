// "What brings you here?" — the visitor's purpose. It only lives in the page
// address (e.g. ?purpose=hiring); nothing about visitors is stored or tracked.

import type { Category } from "./types";

export const PURPOSES = [
  { id: "hiring", label: "I'm hiring / recruiting", title: "Hiring / Recruiting" },
  { id: "collaborator", label: "I'm looking for a collaborator", title: "Collaboration" },
  { id: "academic", label: "I'm interested in academic / research work", title: "Academic / Research" },
  { id: "explore", label: "I just want to explore", title: "Exploring" },
] as const;

export type PurposeId = (typeof PURPOSES)[number]["id"];

export function findPurpose(id: unknown) {
  return PURPOSES.find((p) => p.id === id);
}

// Where each card on a portfolio's home leads (inside /<username>).
// Hiring & collaborator → pick a category first (/interests).
// Academic → straight to Research projects. Explore → straight to everything.
export function purposeHref(username: string, id: PurposeId) {
  const base = `/${username}`;
  switch (id) {
    case "academic":
      return { pathname: `${base}/projects`, query: { purpose: id, category: "Research" satisfies Category } };
    case "explore":
      return { pathname: `${base}/projects`, query: { purpose: id } };
    default:
      return { pathname: `${base}/interests`, query: { purpose: id } };
  }
}
