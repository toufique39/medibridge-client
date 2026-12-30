"use client";

import { useSyncExternalStore } from "react";

// Static server snapshot keeps prerendered HTML deterministic; the client
// snapshot updates the year once hydration completes.
const SERVER_YEAR = 2026;

function subscribe() {
  return () => {};
}

function getClientYear() {
  return new Date().getFullYear();
}

function getServerYear() {
  return SERVER_YEAR;
}

export function CopyrightYear() {
  const year = useSyncExternalStore(
    subscribe,
    getClientYear,
    getServerYear,
  );

  return <>{year}</>;
}
