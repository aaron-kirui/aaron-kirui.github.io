/* =====================================================================
   YOUR PORTFOLIO CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit. Replace the example values
   with your own. To remove an item, delete its { ... } block.
   To add one, copy a block and change it.
   Leave a link as "" (empty) to hide that button.
   ===================================================================== */

const PORTFOLIO = {
  /* ---------- About you ---------- */
  name: "Aaron Kirui",
  role: "Junior Business Central Developer",
  location: "Nairobi, Kenya",
  // Put a square photo in the "assets" fStart-Process "c:\Users\Admin\Aaron-Portfolio\index.html"older and write its path here,
  // e.g. "assets/profile.jpg". Leave "" to show your initials instead.
  photo: "assets/profile.jpg.jpeg",
  tagline:
    "Passionate about creating Microsoft Dynamics 365 Business Central extensions.",
  about: [
    "After graduating from Kabarak University in 2025, I interned at a Microsoft partner company, working with Dynamics 365 Business Central.",
    "I learnt a lot during my internship, and that experience led me to specialise in this field.",
  ],
  skills: ["Creating Reports", "Working with APIs", "Creating Tables", "Creating Pages", "Creating Codeunits", "Creating Extensions", "Creating Queries", "Creating XMLports", "Creating Permissions"],

  // Put your CV/resume PDF in the "assets" folder, e.g. "assets/cv.pdf". Leave "" to hide.
  cv: "N/A",

  /* ---------- Contact & social links (leave "" to hide) ---------- */
  contact: {
    email: "kruiaaron@gmail.com",
    linkedin: "Aaron Kirui",
    github: "aaron-kirui",
    twitter: "@Haroni",
    instagram: "Arap_Kirui",
    website: "https://aaron_kirui.com",
  },

  /* ---------- Employers / experience (most recent first) ---------- */
  experience: [
    {
      company: "Brisk Dyanamics",
      companyUrl: "https://briskdynamics.com/",
      role: "Junior Business Central Developer",
      period: "2026 October — Present",
      location: "Nairobi, Kenya",
      points: [
        "What you are responsible for, in one line.",
        "A result you are proud of (numbers help: 'cut load time by 40%').",
      ],
    },
        {
      company: "Brisk Dyanamics",
      companyUrl: "https://briskdynamics.com/",
      role: "Business Central Developer Intern",
      period: "2026 March — 2026September",
      location: "Nairobi, Kenya",
      points: [
        "What you are responsible for, in one line.",
        "A result you are proud of (numbers help: 'cut load time by 40%').",
      ],
    },
    {
      company: "Kenya Wildlife Service",
      companyUrl: "https://kws.go.ke/",
      role: "IT Support Technician  - Attachee",
      period: "2025 January — 2025 April",
      location: "Nairobi, Kenya",
      points: ["Worked as an IT Support Technician"],
    },
  ],

  /* ---------- Projects ---------- */
  projects: [
    {
      title: "Pensioners Dynamic 365 Business Central Extension",
      description:
        "Helping an Organization to manage their pensioners using Microsoft Dynamics 365 Business Central Extension.",
      tags: ["Tech 1", "Tech 2", "Tech 3"],
      // Optional screenshot, e.g. "assets/project1.png". Leave "" for none.
      image: "",
      link: "",   // live demo / website
      source: "", // GitHub or code link
    },
    {
      title: "Investment Management Dynamics 365 Business Central Extension",
      description: "Helping an Organization to manage their investments using Microsoft Dynamics 365 Business Central Extension.",
      tags: ["Tech 1", "Tech 2"],
      image: "",
      link: "",
      source: "",
    },
    {
      title: "Tenant Management Dynamics 365 Business Central Extension",
      description: "Helping an Organization to manage their tenants using Microsoft Dynamics 365 Business Central Extension.",
      tags: ["Tech 1"],
      image: "",
      link: "",
      source: "",
    },
  ],

  /* ---------- Certifications ---------- */
  certifications: [
    {
      name: "Business Central Developer Associate",
      issuer: "Microsoft",
      date: "2027",
      credentialUrl: "", // link to verify the certificate
    },
    {
      name: "Introduction to Cybersecurity",
      issuer: "Cyber Shujaa",
      date: "2023",
      credentialUrl: "",
    },
  ],
};
