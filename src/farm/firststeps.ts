// The first minutes on a new farm, told in pictures (nothing is read out): plant
// something in the field, water it, feed the hen, collect the egg, pick the crop.
// What was done is worked out from the farm itself, so that nothing extra is kept
// and a farm from before this existed shows the right step.
import { thirst, type Farm } from './logic';

export type StepId = 'plant' | 'water' | 'feed' | 'collect' | 'pick';

export interface Step {
  id: StepId;
  pic: string;
  done: boolean;
}

export function stepsOf(farm: Farm): Step[] {
  const picked = farm.stats.harvests > 0;
  const fields = farm.items.filter((i) => i.kind === 'field');
  const planted = picked || fields.some((i) => i.crop);
  const watered = picked || fields.some((i) => (i.stage ?? 0) > 0);
  const fed = farm.stats.produce > 0 || farm.items.some((i) => i.ready);
  const collected = farm.stats.produce > 0;
  return [
    { id: 'plant', pic: 'seedling', done: planted },
    { id: 'water', pic: 'droplet', done: watered },
    { id: 'feed', pic: 'ear-of-corn', done: fed },
    { id: 'collect', pic: 'egg', done: collected },
    { id: 'pick', pic: 'carrot', done: picked },
  ];
}

/** The ribbon is shown to a young farm only: until it has picked and collected once, and never after the second level. */
export function showSteps(farm: Farm, level: number): boolean {
  return level <= 2 && stepsOf(farm).some((s) => !s.done);
}

/** The step to do now (the first that is not done). */
export function currentStep(farm: Farm): Step | null {
  return stepsOf(farm).find((s) => !s.done) ?? null;
}

/** The thing on the farm that this step is about, so that the picture can look at it. */
export function stepTarget(farm: Farm, step: StepId): number | null {
  const field = farm.items.find((i) => i.kind === 'field' && (step === 'plant' ? !i.crop : step === 'water' ? i.crop && thirst(i) > 0 : step === 'pick' ? i.crop && thirst(i) === 0 : false));
  if (step === 'plant' || step === 'water' || step === 'pick') return field?.id ?? farm.items.find((i) => i.kind === 'field')?.id ?? null;
  const hen = farm.items.find((i) => i.kind === 'chicken');
  return hen?.id ?? null;
}
