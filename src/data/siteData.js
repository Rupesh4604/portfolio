// Shared identity, navigation and links used by the site shell.

export const site = {
  name: "Rupesh Mediboyina",
  initials: "RM",
  legalName: "M Rupesh Kumar Yadav",
  email: "rupesh32003@gmail.com",
  cv: "/resume.pdf",
  city: "New Delhi",
  utcOffsetMinutes: 330, // IST, UTC+5:30
};

// Primary navigation.
export const nav = [
  { to: "/projects", label: "Projects" },
  { to: "/research", label: "Research" },
  { to: "/blog", label: "Blog" },
  { to: "/career", label: "Career" },
  { to: "/contact", label: "Contact" },
];

export const links = {
  github: "https://github.com/Rupesh4604",
  scholar: "https://scholar.google.com/citations?user=3uXHnsAAAAAJ&hl=en",
  kaggle: "https://www.kaggle.com/rupeshkumaryadav",
  huggingface: "https://huggingface.co/Rupeshkumar03",
  linkedin: "https://www.linkedin.com/in/mediboyina-rupesh-kumar-yadav-8b7a14205/",
  orcid: "https://orcid.org/0000-0001-7148-0660",
  email: `mailto:${site.email}`,
};
