// Fixed target is chosen once. Current source count is derived from the exact collection.
import {ITEMS_A,TARGET as TARGET_A} from './catalog-a.js';
import {ITEMS_B,TARGET as TARGET_B} from "./catalog-b.js";
import {ITEMS_C,TARGET as TARGET_C} from "./catalog-c.js";
if(TARGET_C!==TARGET_A||TARGET_A!==240||TARGET_B!==TARGET_A)throw Error("Sashiko fixed target mismatch");
export const TARGET=TARGET_A;
export const ITEMS=[...ITEMS_A,...ITEMS_B,...ITEMS_C];
