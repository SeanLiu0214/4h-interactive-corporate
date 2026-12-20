import { initNavigation } from "./navigation.js";
import { initAnimations } from "./animations.js";

initNavigation();
initAnimations();

document.querySelector("#copyright-year").textContent = new Date().getFullYear();
