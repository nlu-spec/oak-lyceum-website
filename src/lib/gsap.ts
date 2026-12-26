import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
export const MOTION = '(prefers-reduced-motion: no-preference)';
export const DESKTOP = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';
