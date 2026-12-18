/**
 * Chapters = page sections. The order here is the scroll order, and each `id` is
 * also the key the 3D choreography uses (see three/choreography.js). To add a
 * section: add an entry here, a component in sections/, and (optionally) a
 * choreography entry — a missing one falls back to the hero pose.
 */
export const chapters = [
  { id: "hero", kanji: "斬", label: "Start", nav: false },
  { id: "about", kanji: "序", label: "About", title: "The Swordsman", sub: "Who I am" },
  { id: "techniques", kanji: "技", label: "Skills", title: "Techniques", sub: "Tools I fight with" },
  { id: "voyage", kanji: "航", label: "Experience", title: "Voyage Log", sub: "Where I've sailed" },
  { id: "battles", kanji: "戦", label: "Projects", title: "Battles", sub: "Things I've built" },
  { id: "dojo", kanji: "修", label: "Training", title: "Dojo", sub: "Education & certifications" },
  { id: "crew", kanji: "縁", label: "Contact", title: "Join the Crew", sub: "Let's build something" },
];

export const chapterIds = chapters.map((c) => c.id);
