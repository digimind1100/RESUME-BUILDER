function normalizePathname(pathname) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }

  return pathname;
}

export function assertPrerenderRoutePath(requestedUrl, finalUrl) {
  const requested = new URL(requestedUrl);
  const actual = new URL(finalUrl);

  if (normalizePathname(requested.pathname) !== normalizePathname(actual.pathname)) {
    throw new Error(
      `Prerender route mismatch. Requested URL: ${requested.href}. ` +
        `Actual final URL: ${actual.href}.`,
    );
  }
}
