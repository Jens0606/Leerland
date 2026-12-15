// How a thing stands (batch 6): 0 to 3 quarter turns. 0 is the door on the lower left wall (as the art is drawn), then the door goes round
// lower right (3), upper right (2), upper left (1) each time the child taps Rotate. Odd turns take h by w tiles instead of w by h (the old
// `f` flag is the same as an odd turn, and an old save with `f` and no turn is turn 3: the door on the lower right, as it always was).
export type Facing = 0 | 1 | 2 | 3;
export const facingOf = (it: { f?: boolean; r?: number }): Facing => (it.r === 0 || it.r === 1 || it.r === 2 || it.r === 3 ? it.r : it.f ? 3 : 0);
export const nextFacing = (r: number): Facing => (((r + 3) % 4) as Facing);
export const swapsSides = (r: number): boolean => r % 2 === 1;
/** The side a building's door is on, as a step in tiles from its footprint (0 = lower left row, 1 = lower right column, 2 = upper right row, 3 = upper left column). */
export const doorSide = (r: number): 'SW' | 'SE' | 'NE' | 'NW' => (r === 0 ? 'SW' : r === 3 ? 'SE' : r === 2 ? 'NE' : 'NW');
