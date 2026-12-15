import assert from "node:assert/strict";
import { test } from "node:test";
import { isPortfolioRepository } from "../src/hooks/publicProjectFilter.ts";

const repo = (name, overrides = {}) => ({
  full_name: "roshanjagdesh13/" + name,
  fork: false,
  archived: false,
  ...overrides,
});

test("maintainers can exclude a public repository with the portfolio-hidden topic", () => {
  assert.equal(
    isPortfolioRepository(
      repo("example", { topics: ["react", "portfolio-hidden"] }),
      new Set(),
    ),
    false,
  );
  assert.equal(
    isPortfolioRepository(repo("showcase", { topics: ["react"] }), new Set()),
    true,
  );
});

test("private, archived, forked and already curated repositories are not imported", () => {
  const existing = new Set(["roshanjagdesh13/work"]);
  assert.equal(isPortfolioRepository(repo("WORK"), existing), false);
  for (const flag of ["private", "fork", "archived"]) {
    assert.equal(
      isPortfolioRepository(repo("example", { [flag]: true }), existing),
      false,
    );
  }
  assert.equal(
    isPortfolioRepository(repo("new-public-project"), existing),
    true,
  );
});
