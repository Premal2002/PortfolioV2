import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import TechniquesSection from "./TechniquesSection";
import VoyageSection from "./VoyageSection";
import BattlesSection from "./BattlesSection";
import DojoSection from "./DojoSection";
import CrewSection from "./CrewSection";

/**
 * Chapter id → component. Paired with config/chapters.js: a chapter without a
 * component here is skipped, so sections can be turned off by deleting a line.
 */
export const sectionComponents = {
  hero: HeroSection,
  about: AboutSection,
  techniques: TechniquesSection,
  voyage: VoyageSection,
  battles: BattlesSection,
  dojo: DojoSection,
  crew: CrewSection,
};
