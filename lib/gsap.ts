import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Registered once, here, rather than in every file that needs
// ScrollTrigger — gsap dedupes re-registration but there's no reason to
// rely on that from multiple call sites.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
