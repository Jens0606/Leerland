// Mandalas: patterns made of rings round a centre. They are drawn from the middle outwards, one ring at a time
// (the ring helpers are in ../pattern.ts), and every shape in them is closed, so each can be coloured on its own.
import type { Lesson, Piece } from '../lessons';
import { circleRing, dotRing, drops, petals, ring, scallops, spokes, starRing } from '../pattern';

const C = 100;

function mandala(id: string, af: string, en: string, steps: Piece[][]): Lesson {
  return { id, af, en, level: 4, size: 200, steps };
}

export const MANDALAS: Lesson[] = [
  mandala('mandala-flower', 'Blommandala', 'Flower mandala', [
    [ring(C, C, 8), ring(C, C, 14)],
    [petals(C, C, 14, 34, 8, 0.45)],
    [ring(C, C, 36), dotRing(C, C, 42, 16, 2.4)],
    [petals(C, C, 44, 66, 12, 0.4, true, -75)],
    [ring(C, C, 68), ring(C, C, 72)],
    [drops(C, C, 72, 90, 24, -90)],
    [scallops(C, C, 90, 24, 11.8), ring(C, C, 97)],
  ]),
  mandala('mandala-star', 'Sterrandala', 'Star mandala', [
    [ring(C, C, 10), starRing(C, C, 10, 26, 8)],
    [ring(C, C, 28), circleRing(C, C, 34, 8, 8, -67.5)],
    [starRing(C, C, 46, 70, 16, -90)],
    [ring(C, C, 48), dotRing(C, C, 59, 16, 2.2, -90)],
    [ring(C, C, 72), spokes(C, C, 72, 80, 48)],
    [ring(C, C, 82), scallops(C, C, 82, 16, 16.1, -90)],
    [dotRing(C, C, 92, 32, 2.6), ring(C, C, 97)],
  ]),
  mandala('mandala-lotus', 'Lotusmandala', 'Lotus mandala', [
    [ring(C, C, 9)],
    [petals(C, C, 10, 38, 6, 0.5, true, -90)],
    [petals(C, C, 24, 52, 6, 0.5, true, -60)],
    [ring(C, C, 54), ring(C, C, 57)],
    [petals(C, C, 57, 80, 12, 0.42, true, -90)],
    [ring(C, C, 83), drops(C, C, 83, 96, 12, -90)],
    [dotRing(C, C, 90, 12, 1.8, -75), ring(C, C, 98)],
  ]),
  mandala('mandala-sun', 'Sonmandala', 'Sun mandala', [
    [ring(C, C, 18), ring(C, C, 26)],
    [circleRing(C, C, 36, 12, 8, -90)],
    [ring(C, C, 52), dotRing(C, C, 57, 24, 2)],
    [starRing(C, C, 60, 84, 12, -90)],
    [petals(C, C, 62, 80, 12, 0.35, false, -75)],
    [ring(C, C, 86), drops(C, C, 86, 98, 24, -90)],
  ]),
];
