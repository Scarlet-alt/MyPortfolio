/**
 * Local fallback project data — the single source used when Sanity is not yet
 * configured/reachable, and the content the seed/enrich scripts migrate into
 * Sanity.
 *
 * Each project points at a local `cover.png` under /public/assets/projects/.
 * The fetch layer resolves the actual cover with this priority:
 *   1. Sanity-uploaded cover  2. this local cover.png  3. monogram placeholder
 *
 * Rich-text fields are plain strings: blank lines separate paragraphs/blocks,
 * and lines starting with "- " render as a bullet list (see RichText.tsx).
 *
 * Content structure per project (case-study fields, all first-person):
 *   overview            -> "Overview" (the introductory paragraph)
 *   goals               -> "My goal"
 *   problem             -> "The problem"
 *   solution            -> "What I built"
 *   developmentProcess  -> "How it works"
 *   architecture        -> "Technical approach"
 *   mainFeatures        -> feature cards (supplementary, not required)
 *   challenges          -> "Main challenges"
 *   lessonsLearned      -> "What I learned"
 *   currentStatus       -> "Current status"
 * `purpose` and `results` are intentionally unused going forward (superseded
 * by "My goal"/"The problem" and "Current status" respectively).
 */

export type LocalProject = {
  slug: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  technologies: string[];
  status?: string;
  featured?: boolean;
  displayOrder: number;
  projectNumber: number;
  year?: string;
  type?: string;
  role?: string;
  teamType?: string;
  /** monogram fallback styling (matches the approved card design) */
  accent: string;
  tint: string;
  /** local fallback cover path under /public */
  localCover: string;
  links: { label: string; url: string; type: string }[];
  overview?: string;
  purpose?: string;
  problem?: string;
  goals?: string;
  solution?: string;
  developmentProcess?: string;
  architecture?: string;
  mainFeatures?: string[];
  /** Optional custom heading for the features list, e.g. "Planned features". */
  featuresLabel?: string;
  challenges?: string;
  lessonsLearned?: string;
  results?: string;
  currentStatus?: string;
  nextProjectSlug?: string;
};

export const localProjects: LocalProject[] = [
  {
    slug: "velora-monitor",
    title: "Velora Monitor — Marketplace Automation Assistant",
    shortTitle: "Velora Monitor",
    shortDescription:
      "A desktop automation assistant that monitors marketplace requests, applies configurable pricing and reply rules, and helps sellers manage repetitive workflows from one controlled dashboard.",
    technologies: ["Laravel", "React", "PostgreSQL", "Python", "Docker"],
    status: "Active development",
    featured: true,
    displayOrder: 1,
    projectNumber: 1,
    type: "Personal software product",
    role: "Product design, software development, automation logic and deployment",
    accent: "from-[#F6E7C1] via-[#FBF3DE] to-[#FDF8EC]",
    tint: "#E0A526",
    localCover: "/assets/projects/velora-monitor/cover.png",
    links: [{ label: "Visit website", url: "https://botvelora.com/", type: "live" }],

    overview: `I built Velora Monitor to reduce the amount of repetitive work involved in selling services on the Eldorado marketplace. Sellers often need to watch for new requests, answer buyers quickly, calculate prices according to rank and service type, and keep track of several ongoing actions at once. Velora brings these tasks into one desktop dashboard. It can monitor incoming opportunities, apply configurable pricing and reply rules, display activity logs and show whether the monitoring system is working correctly. My objective was not to remove the seller from the process, but to create an assistant that reacts quickly while keeping the important rules, decisions and failure states visible to the user.`,

    goals: `My goal was to turn a collection of repetitive marketplace actions into a structured product that different sellers could configure according to their own workflow.`,

    problem: `The original selling process required constant attention. A missed request could mean losing an opportunity, while manually calculating prices and writing similar replies repeatedly increased the risk of mistakes.

Another difficulty was that the marketplace does not provide a complete official API for every required action, so the monitoring system needed safe fallbacks, clear logs and visible error states.`,

    solution: `I designed a desktop product containing request monitoring, automatic replies, rank-based pricing, solo and duo pricing rules, configuration screens, activity logs, system-health indicators, Discord authentication, licensing and machine-verification logic.`,

    developmentProcess: `The seller configures pricing and reply rules inside the dashboard and starts the monitor. The monitoring layer watches for relevant requests, the parser extracts the useful information, and the rule engine determines which action or reply should be prepared.

The dashboard records activity and exposes the monitor's status so the seller can see when the system is active, stopped or experiencing a problem.`,

    architecture: `Velora is built as several cooperating layers, not one simple bot script:

- Desktop client
- Monitoring and parsing logic
- Pricing-rule engine
- Reply-template system
- Authentication and licensing
- Configuration storage
- Activity and error logs
- Web services used by the product`,

    mainFeatures: [
      "Marketplace request monitoring",
      "Configurable automation rules",
      "Automatic replies",
      "Rank-based pricing",
      "Solo and duo pricing logic",
      "Activity logs",
      "System-health visibility",
      "Discord authentication",
      "Licence verification",
      "Machine verification",
      "Desktop dashboard",
      "Manual fallback controls",
    ],

    challenges: `- Working without a complete official marketplace API
- Handling page and interface changes
- Keeping pricing flexible for different sellers
- Managing authentication and local state
- Preventing damaged configuration files
- Making failures visible instead of silent
- Packaging the software for other computers
- Balancing automation with manual user control`,

    lessonsLearned: `This project taught me how to think beyond isolated features and design a complete product architecture. I gained experience in automation logic, state management, configurable rules, authentication, licensing, error handling, application packaging and gathering feedback from testers.

I also learned that an automation tool is only useful when its failures are clear and the user can safely take control again.`,

    currentStatus: `Velora Monitor is in active development and testing. I continue improving the monitoring reliability, configuration system and support for different seller pricing strategies.`,

    nextProjectSlug: "velora-website",
  },

  {
    slug: "velora-website",
    title: "Velora — Product Website and Launch Experience",
    shortTitle: "Velora Website",
    shortDescription:
      "A responsive product website created to explain Velora's automation platform, present its features clearly, support its launch, and guide marketplace sellers toward trying the software.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Live",
    displayOrder: 2,
    projectNumber: 2,
    type: "Product website",
    role: "Visual direction, website development, product storytelling and deployment",
    accent: "from-[#F5E3C0] via-[#FAEFD8] to-[#FDF7EA]",
    tint: "#C4881A",
    localCover: "/assets/projects/velora-landing/cover.png",
    links: [{ label: "Visit website", url: "https://botvelora.com/", type: "live" }],

    overview: `I created the Velora website because the desktop product needed a clear way to explain itself. Velora includes monitoring, pricing rules, automatic replies, authentication and licensing, but showing a dashboard alone does not tell a new visitor why those features matter. The website translates the technical product into a simple story: what problem Velora solves, how it helps marketplace sellers, what plans are available and how someone can try it. I designed the website to share the same dark purple and blue identity as the application, while keeping the content focused on product value, screenshots and clear actions leading to the free trial and Discord community.`,

    goals: `My goal was to create a product website that could explain Velora within a few seconds without overwhelming visitors with technical details.`,

    problem: `The product has many interconnected features. Without a structured landing page, visitors could see the interface but still not understand who the product was for or how to begin using it.`,

    solution: `I created the visual direction, content hierarchy, hero section, feature presentation, pricing section, calls to action, responsive layouts and the connection to the Discord community and trial process.`,

    developmentProcess: `The page first communicates the main marketplace problem, then introduces the product interface, explains the most important features and presents the available plans. Visitors can then choose to try the product or join the Discord community.`,

    mainFeatures: [
      "Product positioning",
      "Landing-page hierarchy",
      "Dark visual identity",
      "Conversion-focused calls to action",
      "Pricing presentation",
      "Discord flow",
      "Responsive layout",
      "Domain configuration",
      "Deployment",
      "Product branding",
    ],

    challenges: `- Explaining automation in simple language
- Keeping the page visually strong without hiding the product
- Presenting large dashboard screenshots responsively
- Supporting both free-trial and Discord actions
- Keeping the website updated while the product changes`,

    lessonsLearned: `I developed stronger skills in product storytelling, landing-page structure, responsive design, branding consistency, conversion-focused writing, domain configuration and deployment.`,

    currentStatus: `The website is live.`,

    nextProjectSlug: "terramind-ai",
  },

  {
    slug: "terramind-ai",
    title: "TerraMind AI - Crop Recommendation Prototype",
    shortTitle: "TerraMind AI",
    shortDescription:
      "A full-stack crop recommendation application that processes soil and climate values through a FastAPI recommendation engine and returns three ranked crop suggestions based on similarity to historical agricultural data.",
    technologies: ["React", "TypeScript", "Vite", "Python", "FastAPI", "Pydantic", "scikit-learn", "pandas", "Tailwind CSS"],
    displayOrder: 3,
    projectNumber: 3,
    type: "Academic project",
    accent: "from-[#E4EFDD] via-[#EFF6EA] to-[#F6FAF3]",
    tint: "#5E9C4F",
    localCover: "/assets/projects/terramind-ai/cover.png",
    links: [
      { label: "View repository", url: "https://github.com/Scarlet-alt/Agri-Ai", type: "github" },
    ],

    overview: `I developed TerraMind AI as an academic crop-recommendation project combining a React and TypeScript interface with a Python FastAPI backend. The application collects seven soil and climate values: nitrogen, phosphorus, potassium, temperature, humidity, rainfall and pH, and sends them to a recommendation service. The Python engine standardizes the submitted values and compares them with cleaned crop records using scikit-learn's NearestNeighbors algorithm and Euclidean distance. It returns the three nearest crop suggestions, which the frontend transforms into clear, responsive result cards. This project allowed me to work across interface design, typed request data, API integration, data preprocessing and recommendation logic.`,

    goals: `My goal was to make crop-recommendation data easier to explore through a simple interface. Instead of asking users to interpret a dataset manually, I wanted them to enter familiar soil and climate measurements and receive a small ranked set of understandable crop suggestions.`,

    problem: `Crop suitability depends on several numerical conditions that use different units and ranges. The application needed to collect seven numerical inputs consistently, validate and structure the values before sending them, keep frontend and backend field names aligned, standardize features with different scales before comparison, and return a small and understandable set of results without claiming to replace agricultural expertise.`,

    solution: `I built a React and TypeScript form that collects and validates the seven inputs and sends them as a typed JSON request to a FastAPI backend. The backend receives and validates the request through a Pydantic model, passes the values to the recommendation engine, and returns ranked crop results. The frontend maps the distances into a presentation score and renders the results as responsive cards.`,

    developmentProcess: `When the form is submitted, the request travels from the React interface through a local Vite development proxy to the FastAPI backend, where Pydantic validates it before the recommendation engine compares the values against the prepared crop dataset. The full step-by-step flow, from form input to the three ranked suggestions, is shown in the diagram below.`,

    architecture: `- TypeScript kept frontend request structures consistent with the Pydantic model field names
- FastAPI provided a lightweight Python API with automatic request validation
- Pydantic validated each field in the request body before it reached the engine
- The Vite proxy resolved the local routing difference between port 8080 and port 8001
- StandardScaler prevented larger numerical ranges from dominating the Euclidean distance
- NearestNeighbors provided an understandable, similarity-based recommendation method
- Returning three suggestions made the result set small enough to compare easily`,

    challenges: `- Keeping frontend field names aligned with the Pydantic model
- Connecting port 8080 and port 8001 through a Vite proxy
- Resolving /api/recommend to the backend /recommend endpoint
- Configuring CORS and the Vite proxy correctly during local development
- Standardizing features with different numerical ranges fairly
- Converting raw Euclidean distances into a readable presentation score for the interface
- Managing loading and API-error states in the frontend
- Simplifying the application for academic presentation without breaking the connected workflow`,

    lessonsLearned: `Building TerraMind improved my understanding of building typed forms around structured numerical data, connecting a React frontend to a Python API, FastAPI and Pydantic validation, Vite proxy configuration for local full-stack development, pandas data preparation, feature standardization and its effect on distance-based algorithms, nearest-neighbor recommendation logic, translating raw algorithmic output into understandable interface content, and distinguishing Euclidean distance from confidence or probability.`,

    currentStatus: `TerraMind is an academic prototype. During development, I completed and tested the connected workflow between the React interface, Vite proxy and FastAPI recommendation service. The currently available repository snapshot contains the frontend in a standalone demonstration state with local fallback logic, while the connected architecture represents the complete version built and demonstrated during the project. Results were not validated for professional farming decisions. Euclidean distance is not a probability of crop success. Production deployment, monitoring and expert validation remain future work.`,

    nextProjectSlug: "intelligent-parking",
  },

  {
    slug: "intelligent-parking",
    title: "Intelligent Parking Management System",
    shortTitle: "Intelligent Parking",
    shortDescription:
      "A Java and Spring Boot management system that centralizes parking spaces, reservations, vehicles and operational activity to make availability tracking and daily administration clearer and more reliable.",
    technologies: ["Java 17", "Spring Boot", "Thymeleaf", "JDBC", "SQL Server", "Maven"],
    displayOrder: 4,
    projectNumber: 4,
    type: "Academic software project",
    accent: "from-[#DFE9F4] via-[#ECF2F9] to-[#F4F7FB]",
    tint: "#3F72B0",
    localCover: "/assets/projects/intelligent-parking/cover.png",
    links: [
      { label: "View repository", url: "https://github.com/Scarlet-alt/parking-web", type: "github" },
    ],

    overview: `I developed the Intelligent Parking Management System as an academic project to understand how several related business operations can be managed through one application. A parking facility needs to know which spaces are available, which customer owns a vehicle, whether a reservation exists, when a vehicle entered, whether a session is still active and what invoice should be created. I modelled these relationships in Microsoft SQL Server and built a Spring Boot application that connects the interface to the database. The project allowed me to work on both the visible management screens and the backend rules needed to keep parking information consistent.`,

    goals: `My goal was to build a complete management workflow rather than a set of independent database tables.`,

    problem: `Parking information becomes unreliable when reservations, availability, sessions and invoices are managed separately. A change in one record must be reflected correctly in the others.`,

    solution: `- Customer management
- Vehicle management
- Parking-space management
- Reservations
- Active parking sessions
- Entry and exit records
- Invoices and payments
- Administrative views`,

    developmentProcess: `A customer and vehicle can be connected to a reservation. When the vehicle enters, an active parking session is created and the space status changes. When the vehicle exits, the session is closed, the history is updated and the billing information can be generated.`,

    architecture: `The application is organized into layers:

- Thymeleaf interface
- Spring Boot controllers
- Business and validation logic
- JDBC data-access layer
- Microsoft SQL Server database`,

    challenges: `- Keeping reservations and availability consistent
- Managing session status changes
- Connecting related database entities
- Validating dates
- Handling invoice and history records
- Keeping the management interface understandable`,

    lessonsLearned: `I strengthened my skills in Java, object-oriented programming, Spring Boot, relational modelling, SQL Server, JDBC and business-rule validation.`,

    currentStatus: `Academic prototype.`,

    nextProjectSlug: "cloud-infrastructure",
  },

  {
    slug: "cloud-infrastructure",
    title: "Automated and Scalable Cloud Infrastructure",
    shortTitle: "Cloud Infrastructure",
    shortDescription:
      "An automated AWS deployment environment that uses Ansible, Docker, Nginx and supporting cloud services to provision a reproducible, secure and scalable application infrastructure.",
    technologies: ["AWS", "Docker", "Ansible", "Nginx", "Laravel", "MySQL"],
    displayOrder: 5,
    projectNumber: 5,
    type: "Cloud / DevOps project",
    accent: "from-[#F3E1E8] via-[#F9EDF1] to-[#FBF4F6]",
    tint: "#C06089",
    localCover: "/assets/projects/cloud-infrastructure/cover.png",
    links: [],

    overview: `For this project, my objective was to take a Laravel application that would normally be installed and configured manually and create a more repeatable cloud deployment process. I used AWS EC2 as the Linux server, Docker Compose to run Laravel, MySQL and Nginx in separate containers, and Ansible to automate the preparation of the server. Amazon S3 was used to store application files separately from the virtual machine, while Security Groups controlled which network connections were allowed. I also introduced a Load Balancer layer to prepare the architecture for traffic distribution and future scaling. The main value of the project was not building an AWS dashboard; it was learning how all of these services work together to move an application from local development to a structured cloud environment.`,

    goals: `My goal was to reduce manual server configuration and create a deployment that could be reproduced more consistently.`,

    problem: `A manual Laravel deployment requires installing software, configuring the web server, setting environment variables, preparing the database, managing storage and opening the correct network ports.

Repeating these steps manually can create different environments, forgotten configuration and difficult maintenance.`,

    solution: `I designed an initial cloud architecture containing:

- Git repository
- Ansible automation
- AWS EC2
- Linux
- Docker Compose
- Nginx
- Laravel
- MySQL
- Amazon S3
- Security Groups
- Load Balancer`,

    developmentProcess: `The application source code is stored in Git. Ansible prepares the AWS EC2 server and installs the required environment. Docker Compose then starts the Nginx, Laravel and MySQL services in connected containers.

Nginx receives incoming web requests and forwards them to Laravel. Laravel contains the application logic, while MySQL stores the relational data. Application files are stored in Amazon S3 instead of remaining only on the EC2 machine.

Security Groups restrict access to the infrastructure, and the Load Balancer provides a layer for routing traffic and preparing the architecture for future scaling.`,

    architecture: `Each part of the stack was chosen for a specific reason:

- Git — Stores and versions the application code.
- Ansible — Automates repeated server installation and configuration steps.
- AWS EC2 — Provides the Linux virtual server running the application.
- Docker Compose — Defines and runs Laravel, MySQL and Nginx consistently.
- Nginx — Receives web traffic and forwards requests to Laravel.
- Laravel — Contains the web application and business logic.
- MySQL — Stores application data.
- Amazon S3 — Stores uploaded files separately from the EC2 server.
- Security Groups — Control which network traffic can reach the server.
- Load Balancer — Adds a traffic-routing layer and prepares the design for future scaling.`,

    challenges: `- Configuring network access correctly
- Making containers communicate
- Managing environment variables
- Connecting Laravel to the database
- Configuring Nginx
- Separating files from the EC2 server
- Diagnosing deployment errors
- Making Ansible scripts repeatable`,

    lessonsLearned: `This project helped me understand what happens after an application leaves the developer's computer. I gained practical experience with Linux servers, containers, reverse proxies, cloud networking, storage, security rules and infrastructure automation.

I also learned why repeatable configuration and clear documentation are important when an application must be maintained or deployed again.`,

    currentStatus: `The result was an initial functional cloud deployment and an automated foundation that could be improved further with CI/CD, monitoring, backups and additional availability mechanisms.`,

    nextProjectSlug: "lumagear",
  },

  {
    slug: "lumagear",
    title: "LumaGear — Photography Equipment Store",
    shortTitle: "LumaGear",
    shortDescription:
      "A photography-equipment storefront designed around a clear product catalogue, shopping flow and modern e-commerce experience, with the wider purchasing workflow still under active development.",
    technologies: ["Laravel", "React", "Stripe"],
    status: "In development",
    displayOrder: 6,
    projectNumber: 6,
    type: "E-commerce project",
    accent: "from-[#E7E0F3] via-[#EFEAF8] to-[#F5F1FB]",
    tint: "#7B5EA8",
    localCover: "/assets/projects/lumagear/cover.png",
    links: [],

    overview: `I started LumaGear as an e-commerce project focused on photography, filmmaking, streaming and creator equipment. Unlike a general online store, this concept needed to present products with many technical specifications, compatibility requirements and different use cases. My goal was to explore how a specialised catalogue could help users discover cameras, lenses, lighting, microphones and accessories without becoming overwhelmed. I worked on the visual identity, catalogue structure, category experience, product cards and the planned shopping flow. The project is still in development, so checkout and payment functionality should only be presented as planned unless the code confirms that it has already been implemented.`,

    goals: `My goal was to design a specialised store that makes technical creator equipment easier to discover and compare.`,

    problem: `Photography and filming products contain many specifications. A generic catalogue can make it difficult for users to understand compatibility and choose equipment for their specific needs.`,

    solution: `- Brand and visual direction
- Product categories
- Product cards
- Featured-product sections
- Catalogue layouts
- Product discovery concepts
- Responsive shop interface`,

    mainFeatures: ["Search", "Filters", "Product detail pages", "Cart", "Checkout", "Payment integration"],
    featuresLabel: "Planned features",

    challenges: `- Creating a useful product taxonomy
- Presenting specifications clearly
- Managing image-heavy layouts
- Building trust in an e-commerce design
- Making product discovery work on mobile`,

    lessonsLearned: `I developed stronger understanding of e-commerce UX, product-information hierarchy, reusable catalogue components, image presentation and planning a complete shopping flow.`,

    currentStatus: `In development.`,

    nextProjectSlug: "velora-monitor",
  },

  {
    slug: "aya-portfolio",
    title: "Aya Portfolio — CMS-Driven Engineering Portfolio",
    shortTitle: "Aya Portfolio",
    shortDescription:
      "A custom Next.js portfolio connected to Sanity CMS, allowing projects, text, links and image galleries to be managed without editing the website's source code.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity"],
    status: "Active development",
    displayOrder: 7,
    projectNumber: 7,
    type: "Personal web platform",
    role: "UI/UX design, frontend development, content architecture, CMS integration and deployment preparation",
    accent: "from-[#E7ECEF] via-[#F1F4F6] to-[#FBFCFD]",
    tint: "#4A5B6B",
    localCover: "/assets/projects/aya-portfolio/cover.png",
    links: [],

    overview: `I built this portfolio as more than a static page containing project cards. I wanted a platform that could grow as I complete new academic and personal projects. The public interface was developed with Next.js, TypeScript and Tailwind CSS, while Sanity Studio provides a private content-management area at /studio. From the admin panel, I can create projects, edit case-study text, upload covers and galleries, add links, reorder content, save drafts and publish updates. Each published project automatically receives its own page through a dynamic slug. I also added local fallback data so the portfolio can continue displaying its projects if Sanity is temporarily unavailable.`,

    goals: `My goal was to create a portfolio that I could maintain without editing React components every time I wanted to change a paragraph or upload a screenshot.`,

    problem: `A hardcoded portfolio requires code changes and redeployment for every new project, image or text correction.`,

    solution: `- Custom responsive homepage
- Dynamic project pages
- Reusable case-study template
- Sanity Studio admin panel
- Project content schema
- Gallery image management
- Draft and publishing workflow
- Dynamic slug routes
- External-link management
- Local project fallback
- Local cover fallback
- Seed and migration scripts
- Studio noindex configuration`,

    developmentProcess: `Project content is created and published through Sanity Studio. Next.js queries the published documents, converts them into the portfolio's internal data format and renders the project cards and case-study pages.

A route such as /projects/velora-monitor is generated from the project slug rather than requiring a separate page file.

If Sanity is not available, the website can use the local fallback data.`,

    challenges: `- Matching Sanity versions with Next.js 15 and React 19
- Handling the site before Sanity was configured
- Removing the invalid placeholder Project ID
- Configuring CORS
- Protecting environment variables and tokens
- Migrating six projects without duplicates
- Supporting local and Sanity images
- Preserving the approved design while changing the content source
- Keeping drafts private
- Building dynamic routes`,

    lessonsLearned: `This project taught me how to separate content from presentation. I gained experience with headless CMS architecture, schema design, content queries, normalisation, migrations, environment configuration, CORS, authentication boundaries and secure token handling.`,

    currentStatus: `The portfolio is connected to Sanity and functional. I am currently enriching the case studies with more technical explanations and visual galleries.`,

    nextProjectSlug: "velora-monitor",
  },
];
