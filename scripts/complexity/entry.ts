// Bundled for the browser by measure.cjs: exposes the catalogue and the region finders.
import { ARTS, THEMES } from '../../src/draw/art';
import { LESSONS, lessonSvg } from '../../src/draw/lessons';
import { ALL_PAGES, GROUPS } from '../../src/content/colouring';
import { findRegions, labelLineArt, LINE_ART } from '../../src/draw/regions';
(window as unknown as Record<string, unknown>).CX = { ARTS, THEMES, LESSONS, lessonSvg, ALL_PAGES, GROUPS, findRegions, labelLineArt, LINE_ART };
