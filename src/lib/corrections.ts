import type { Project } from "@/types/portfolio"

/**
 * Corrected wording for text that is stored in the database.
 *
 * Each correction only applies while the database still holds the old text.
 * Edit that text in the admin panel and the correction switches itself off.
 */

interface ProjectCorrection {
  /** How the stored description starts. Once it changes, the correction stops applying. */
  was: string
  use: Partial<Project>
}

const PROJECTS: Record<string, ProjectCorrection> = {
  // HarifMoments
  "3527361a-bc75-4a40-96f3-431b651335d2": {
    was: "A web-based platform for interactive event signage",
    use: {
      title: "HarifMoments",
      my_role: "Co-founder, frontend lead",
      project_type: "Startup",
      tags: ["Next.js", "TypeScript", "Supabase", "Fabric.js", "Tailwind CSS"],
      purpose:
        "Paper guestbooks get lost and group chats get buried. Hosts wanted one place where every wish and photo from the day stays, without asking guests to install an app.",
      description:
        "Wedding guests scan a code, then their wishes and photos appear on the big screen. It works for weddings, graduations, parties and company events. Hosts send digital invitations before the day, and keep the finished board after it.",
      key_features: [
        "A live signboard that updates while guests write",
        "QR entry with no app and no login",
        "Digital invitations in Amharic and English",
        "A queue where hosts approve what guests send",
        "Exports that print at A3 and A2",
      ],
      what_i_learned: [
        "Drawing the board with React elements got slow, so I rebuilt it on canvas with Fabric.js",
        "Boards looked soft on sharp screens and in print until I fixed the scaling",
        "Anything a guest sends can land in front of the whole family, so approving messages needed more design time than I expected",
      ],
    },
  },
  // Munich Tech Expo
  "594af3f0-b78c-4f6c-a003-e19d7ef7d719": {
    was: "A multi-layered innovation gateway",
    use: {
      title: "Munich Tech Expo 2026",
      my_role: "Frontend developer intern at HOPn, remote",
      project_type: "Internship",
      tags: ["React", "TypeScript", "Tailwind CSS", "REST APIs"],
      live_url: "https://munichtechexpo.com",
      purpose: "The expo needed one site for visitors, exhibitors, startups and investors.",
      description:
        "The website of a tech event in Munich, built from Addis Ababa. I worked on it from August 2025 to February 2026. The team has changed the site since then, so what you see today isn’t all mine.",
      key_features: [
        "The first production version of the site",
        "More than 15 reusable React and TypeScript components",
        "Pages connected to the team’s REST APIs",
        "Layouts for phone and desktop",
      ],
      what_i_learned: [
        "Pages loaded 15% faster by the end of my internship than when I started",
        "How to work remotely in an agile team spread across countries",
      ],
    },
  },
  // EstateLedger
  "719317c4-9bdf-4501-afbb-27ea7c0c8efa": {
    was: "EstateLedger is a trust-first Web3 real estate marketplace",
    use: {
      title: "EstateLedger",
      my_role: "Frontend developer",
      project_type: "Hackathon",
      tags: ["Map search", "Wallet signatures", "ERC-721", "Test network"],
      purpose:
        "Property deals are slow and hard to trust. Buyers can’t easily verify an owner, and the same paperwork repeats at every step. EstateLedger turns each risky step into a check you can see.",
      description:
        "Find a property on the map, then check who really owns it before you pay. Owners send in their papers, an admin reviews them, and the approved title gets a record on a blockchain.\n\nIt’s a proof of concept on a test network. It doesn’t transfer legal title.",
      key_features: [
        "Map search by area, price, amenities and verified title",
        "Identity checks linked to a wallet signature",
        "Title records on a blockchain, after an admin reviews the papers",
        "Lease and escrow steps, tracked from application to release",
        "Review queues, risk scores and an audit log for admins",
      ],
      what_i_learned: [
        "Tenants, owners and admins each need a different view, without turning it into three dashboards",
        "Money in escrow or an unconfirmed transaction needs its own message, not a spinner",
        "Wallet signatures can sit in a normal website without scaring off people who don’t use crypto",
      ],
    },
  },
  // Stock management system
  "25d68961-cd1e-4055-bde7-94c5f18eec12": {
    was: "The Stock Management System is a full-stack web application",
    use: {
      title: "Stock management system",
      my_role: "Full-stack developer",
      project_type: "Personal project",
      tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase"],
      github_url: "https://github.com/jabez-abija2399/stock-management",
      images: ["/img/stock-levels.webp", "/img/stock-reports.webp"],
      purpose:
        "I built it to work through a real inventory system from the database up: knowing what’s left before it runs out.",
      description:
        "Inventory for a shop or warehouse, where staff and admins can do different things. The pictures show the real app with sample data.",
      key_features: [
        "Products, stock in and stock out, across several warehouses",
        "Alerts when an item falls below its minimum",
        "Four roles, from viewer to super admin, checked on the server",
        "A log of every stock movement",
        "Barcode scanning, and import from a spreadsheet",
        "Reports on sales, spending and stock value",
      ],
      what_i_learned: [
        "Modelling products, movements and users in PostgreSQL with Prisma",
        "Every change has to check the user’s role on the server, not only in the page",
      ],
    },
  },
}

/** key: [old text, new text] */
const COPY: Record<string, [string, string]> = {
  "nav.cta": ["Hire me", "Write to me"],
  "footer.cta_eyebrow": ["11. Ready to collaborate?", "Contact"],
  "footer.cta_title": ["Let's engineer something robust together.", "Have an idea? I can build it."],
  "footer.cta_button": ["Start a project", "Write to me"],
  "footer.sitemap_label": ["Sitemap", "Pages"],
  "projects.archive_eyebrow": ["System archive // Index", "Projects"],
  "projects.archive_title": ["Selected production projects", "Things I’ve built"],
  "projects.archive_subtitle": [
    "A structured index of deployed applications, architectural case studies, and frontend experiments.",
    "A startup, an internship, a hackathon and a personal project.",
  ],
  "project.kicker": ["system.spec // case study", "Project"],
  "project.brief_eyebrow": ["01. Technical brief & problem", "The problem"],
  "project.brief_title": ["Why this was engineered", "Why it exists"],
  "project.features_eyebrow": ["02. Implementation specifications", "The work"],
  "project.features_title": ["Core architecture & functional capabilities", "What I built"],
  "project.learned_eyebrow": ["03. Engineering takeaways", "Afterwards"],
  "project.learned_title": ["Hardest technical challenges & insights", "What I learned"],
  "project.up_next_eyebrow": ["Catalog traversal", "More"],
  "project.up_next_title": ["Browse more case studies", "See the other projects"],
}

export const correctProject = (project: Project): Project => {
  const fix = PROJECTS[project.id]
  return fix && project.description?.startsWith(fix.was) ? { ...project, ...fix.use } : project
}

export const correctCopy = (copy: Record<string, string>): Record<string, string> => {
  const out = { ...copy }
  for (const [key, [was, use]] of Object.entries(COPY)) {
    if (out[key] === was) out[key] = use
  }
  return out
}
