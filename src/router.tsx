// src/router.tsx
import { createRouter } from "@tanstack/solid-router";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultErrorComponent: (err) => <div>{err.error.stack}</div>,
  });

  return router;
}
