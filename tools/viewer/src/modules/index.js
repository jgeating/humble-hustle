// The modules the viewer has, in the order the mode bar and the Explain menu show them (MODULES.md). A new one is a file here and a line.
import wiring, { works } from './wiring.js';
import structures from './structures.js';
import thermals from './thermals.js';
import morphology from './morphology.js';
import actuation from './actuation.js';
import dynamics from './dynamics.js';
import heat from './heat.js';
import record from './playback.js';
import cfd from './cfd.js';

export const MODULES = [morphology, actuation, dynamics, structures, thermals, heat, record, cfd, wiring, works];
