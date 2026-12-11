// The one place where the sprites come from. The core never draws a sprite directly: it goes through
// these adapters, which hide the art part's conventions (top-vertex placement, animation times, fence sides).
export * from './art/index';
