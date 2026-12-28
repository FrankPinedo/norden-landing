import { initHeader } from './header.js';
import { initReveal } from './reveal.js';
import { initProjects } from './projects.js';
import { initLightbox } from './lightbox.js';
import { initPlan } from './plan.js';
import { initFloating } from './floating.js';

initHeader();
initReveal();
initFloating();
initPlan();
const openProject = initLightbox();
initProjects(openProject);
