interface RepositoryVisibility {
  full_name: string;
  private?: boolean;
  fork: boolean;
  archived: boolean;
  topics?: string[];
}

export function isPortfolioRepository(
  repository: RepositoryVisibility,
  known: ReadonlySet<string>,
): boolean {
  return (
    !repository.private &&
    !repository.fork &&
    !repository.archived &&
    !repository.topics?.includes("portfolio-hidden") &&
    !known.has(repository.full_name.toLowerCase())
  );
}
