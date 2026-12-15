export const APP_CONFIG = Object.freeze({
  hubId: "l2e-exploring-emerging-digital-technologies",
  hubVersion: "0.1.0",
  courseKey: "gateway-level-2-digital-it-skills",
  siteName: "Exploring New and Emerging Digital Technologies",
  shortName: "L2E Computing Hub",
  qualification: "Gateway Level 2 Digital and IT Skills",
  unitCode: "M/618/3683",
  coreVersion: "0.2.26",
  learnerApiContractVersion: "0.1.0",
  submissionContractVersion: "0.1.0",
  schemaVersion: "0.1.0",
  contentPackageVersion: "0.1.0",
  currentPhase: "Weeks 1 to 17: formative teaching on emerging digital technologies",
  navigation: Object.freeze([
    Object.freeze({ id: "home", label: "Home", path: "" }),
    Object.freeze({ id: "week-1", label: "Week 1", path: "week-1/" }),
    Object.freeze({ id: "week-2", label: "Week 2: IoT, RFID, NFC and wearables", path: "week-2/" }),
    Object.freeze({ id: "week-3", label: "Week 3: Cloud technology - SaaS, IaaS, PaaS, DaaS", path: "week-3/" }),
    Object.freeze({ id: "week-4", label: "Week 4: AI - smart devices, robots and neural networks", path: "week-4/" }),
    Object.freeze({ id: "week-5", label: "Week 5: VR, AR, 3D printing and 4D printing", path: "week-5/" }),
    Object.freeze({ id: "week-6", label: "Week 6: 5G, IPv6, blockchain, serverless and SD-WAN", path: "week-6/" }),
    Object.freeze({ id: "week-7", label: "Week 7: Drones, social media, vlogs and consolidation", path: "week-7/" }),
    Object.freeze({ id: "week-8", label: "Week 8: Personal and business uses of emerging technologies", path: "week-8/" }),
    Object.freeze({ id: "week-9", label: "Week 9: Business objectives", path: "week-9/" }),
    Object.freeze({ id: "week-10", label: "Week 10: Why organisations invest in emerging technologies", path: "week-10/" }),
    Object.freeze({ id: "week-11", label: "Week 11: Benefits of emerging technologies", path: "week-11/" }),
    Object.freeze({ id: "week-12", label: "Week 12: Costs and drawbacks of emerging technologies", path: "week-12/" }),
    Object.freeze({ id: "week-13", label: "Week 13: Risks of emerging technologies", path: "week-13/" }),
    Object.freeze({ id: "week-14", label: "Week 14: Legal and ethical issues of emerging technologies", path: "week-14/" }),
    Object.freeze({ id: "week-15", label: "Week 15: Researching emerging technologies within a sector", path: "week-15/" }),
    Object.freeze({ id: "week-16", label: "Week 16: Emerging technology uses within a sector", path: "week-16/" }),
    Object.freeze({ id: "week-17", label: "Week 17: Impacts of emerging technologies", path: "week-17/" }),
    Object.freeze({ id: "course-guide", label: "Course Guide", path: "course-guide/" }),
    Object.freeze({ id: "resources", label: "Resources", path: "resources/" }),
    Object.freeze({ id: "help", label: "Help", path: "help/" }),
    Object.freeze({ id: "account", label: "Account", path: "account/" })
  ]),
  courseSectionIds: Object.freeze([
    "home",
    "week-1",
    "week-2",
    "week-3",
    "week-4",
    "week-5",
    "week-6",
    "week-7",
    "week-8",
    "week-9",
    "week-10",
    "week-11",
    "week-12",
    "week-13",
    "week-14",
    "week-15",
    "week-16",
    "week-17",
    "course-guide"
  ]),
  features: Object.freeze({
    authentication: true,
    onboarding: true,
    progress: true
  }),
  ui: Object.freeze({
    contextType: "assignment",
    showLearningOutcomes: true,
    showAssignmentContext: true,
    showExamContext: false,
    showProjectContext: false,
    showIndependentStudy: true,
    showProgress: false
  }),
  theme: Object.freeze({
    primary: "#1e4d6b",
    accent: "#2a7a62"
  }),
  curriculumPackage: "content/l2e-exploring-emerging-digital-technologies"
});

export type AppConfig = typeof APP_CONFIG;
export type NavigationItem = (typeof APP_CONFIG.navigation)[number];
