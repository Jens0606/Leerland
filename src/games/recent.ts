// Remembers the last few things a game asked, so that the same letter or
// word does not come twice in a row.
export class Recent {
  private list: string[] = [];

  constructor(private readonly keep: number) {}

  get items(): readonly string[] {
    return this.list;
  }

  add(item: string): void {
    this.list = [...this.list.filter((x) => x !== item), item].slice(-this.keep);
  }
}
