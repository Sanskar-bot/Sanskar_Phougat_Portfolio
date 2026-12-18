/**
 * Single source of truth for personal details and links used across the site.
 * Facts here are verified (resume, LinkedIn, GitHub); keep them that way.
 */
export const SITE = {
  name: "Sanskar Phougat",
  email: "sanskarphougat34@gmail.com",
  location: "Noida, India",
  resume: {
    href: "/Sanskar_Phougat_Cybersecurity_Resume.pdf",
    filename: "Sanskar_Phougat_Cybersecurity_Resume.pdf",
    label: "Download Cybersecurity Resume",
  },
  links: {
    github: "https://github.com/Sanskar-bot",
    linkedin: "https://www.linkedin.com/in/sanskar-phougat",
    tryhackme: "https://tryhackme.com/p/Sanskar2003",
    leetcode: "https://leetcode.com/u/Sanskar_Phougat/",
    credly: "https://www.credly.com/badges/2ff97e1c-e017-44cf-bd28-08f6d64c0b6d",
    sigma: "https://github.com/SigmaHQ/sigma",
  },
} as const;

/** Home-page sections in document order (drives the nav and active indicator). */
export const SECTIONS = [
  { id: "work", label: "Work", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "toolkit", label: "Toolkit", index: "03" },
  { id: "about", label: "About", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
] as const;
