// A small window for the automatic tests to look through: what the app is
// showing and saying. It holds nothing that is not already on the screen.
export type Hook = Record<string, unknown>;

export function hook(): Hook {
  const w = window as unknown as { __leerland?: Hook };
  w.__leerland ??= {};
  return w.__leerland;
}
