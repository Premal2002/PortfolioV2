// Single source of truth for section navigation.
// Re-exported from data/mock so existing imports keep working, but lives on its
// own so the command palette can pull it without importing portfolio content.
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];
