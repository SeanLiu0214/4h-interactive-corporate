import { initNavigation } from "./navigation.js";
import { initAnimations } from "./animations.js";

initNavigation();
initAnimations();

const copyrightYear = document.querySelector("#copyright-year");
copyrightYear.textContent = Math.max(Number(copyrightYear.textContent), new Date().getFullYear());
