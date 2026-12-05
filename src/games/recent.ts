// Remembers the last few things a game asked, so that the same letter or
// word does not come twice in a row.
export class Recent<T = string> {
  private list: T[] = [];

  constructor(private readonly keep: number) {}

  get items(): readonly T[] {
    return this.list;
  }

  add(item: T): void {
    this.list = [...this.list.filter((x) => x !== item), item].slice(-this.keep);
  }
}
