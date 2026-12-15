import { validatePackage } from "@learning-platform/content";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { activityFromPackage, homeWeeksFromPackage, weekPageFromPackage, type ContentPackage } from "./from-package";
import { applyL2eCurriculum } from "./apply-runtime";
import { configureBundledPackage, runtimeContentPackage } from "./runtime-weeks";
import pkg from "../../content/l2e-exploring-emerging-digital-technologies/package.json";

const bundled = pkg as ContentPackage;

beforeAll(() => {
  configureBundledPackage(bundled);
});

afterEach(() => {
  delete window.__lpPackage;
  delete window.__lpLivePackage;
  delete window.__lpPublishedCurriculum;
  document.body.removeAttribute("data-curriculum-source");
});

describe("L2E package hydration", () => {
  it("validates the combined content package", () => {
    const result = validatePackage(pkg);
    expect(result.valid).toBe(true);
  });

  it("exposes Weeks 1 to 17 for the learner home and week pages", () => {
    const weeks = homeWeeksFromPackage(pkg);
    expect(weeks.map((item) => item.label)).toEqual([
      "Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8", "Week 9", "Week 10", "Week 11", "Week 12", "Week 13", "Week 14", "Week 15", "Week 16", "Week 17"
    ]);
    expect(weeks.map((item) => item.path)).toEqual([
      "week-1/", "week-2/", "week-3/", "week-4/", "week-5/", "week-6/", "week-7/", "week-8/", "week-9/", "week-10/", "week-11/", "week-12/", "week-13/", "week-14/", "week-15/", "week-16/", "week-17/"
    ]);
    expect(weeks[0].title).toBe("Introduction to New and Emerging Digital Technologies");
    expect(weeks[1].title).toBe("Internet of Things, RFID, NFC and Wearables");
    expect(weeks[2].title).toBe("Cloud Technology, SaaS, IaaS, PaaS and DaaS");
    expect(weeks[3].title).toBe("AI and Intelligent Computing: Smart Devices, Robots and Neural Networks");
    expect(weeks[4].title).toBe("Virtual Reality, Augmented Reality, 3D Printing and 4D Printing");
    expect(weeks[5].title).toBe("5G, IPv6, Blockchain, Serverless Computing and SD-WAN");
    expect(weeks[6].title).toBe("Drones, Social Media, Vlogs and Emerging Technologies Consolidation");
    expect(weeks[7].title).toBe("Personal and Business Uses of Emerging Technologies");
    expect(weeks[8].title).toBe("Business Objectives");
    expect(weeks[9].title).toBe("Why Organisations Invest in Emerging Technologies");
    expect(weeks[10].title).toBe("Benefits of Emerging Technologies");
    expect(weeks[11].title).toBe("Costs and Drawbacks of Emerging Technologies");
    expect(weeks[12].title).toBe("Risks of Emerging Technologies");
    expect(weeks[13].title).toBe("Legal and Ethical Issues of Emerging Technologies");
    expect(weeks[14].title).toBe("Researching Emerging Technologies Within a Sector");
    expect(weeks[15].title).toBe("Emerging Technology Uses Within a Sector");
    expect(weeks[16].title).toBe("Impacts of Emerging Technologies");
    expect(weeks[0].current).toBe(true);
    const week1 = weekPageFromPackage(pkg, "week-1");
    expect(week1?.sessions.map((item) => item.id)).toEqual(["week-1-session"]);
    expect(week1?.sessions[0].activities.map((item) => item.id)).toEqual([
      "week-1-welcome",
      "week-1-digital-technology",
      "week-1-current-emerging",
      "week-1-mobile",
      "week-1-intelligent-computing",
      "week-1-iot",
      "week-1-cloud",
      "week-1-industry",
      "week-1-knowledge-check",
      "week-1-reflection",
      "week-1-exit-ticket"
    ]);
    const week2 = weekPageFromPackage(pkg, "week-2");
    expect(week2?.sessions[0].activities.map((item) => item.id)).toEqual([
      "week-2-starter",
      "week-2-iot",
      "week-2-iot-sectors",
      "week-2-rfid",
      "week-2-nfc",
      "week-2-rfid-vs-nfc",
      "week-2-wearables",
      "week-2-smart-settings",
      "week-2-benefits-risks",
      "week-2-privacy",
      "week-2-trends",
      "week-2-reflection",
      "week-2-exit"
    ]);
    const week3 = weekPageFromPackage(pkg, "week-3");
    expect(week3?.sessions[0].activities.map((item) => item.id)).toEqual([
      "week-3-starter",
      "week-3-cloud-outline",
      "week-3-local-vs-cloud",
      "week-3-saas",
      "week-3-iaas",
      "week-3-paas",
      "week-3-daas",
      "week-3-models-match",
      "week-3-responsibility",
      "week-3-scenarios",
      "week-3-benefits-risks",
      "week-3-org-example",
      "week-3-extension",
      "week-3-profile",
      "week-3-exit"
    ]);
  });

  it("includes each supported interactive type in Weeks 1 to 3", () => {
    const required = ["single-choice", "classification", "short-response", "reflection"];
    for (const weekId of ["week-1", "week-2", "week-3"]) {
      const page = weekPageFromPackage(pkg, weekId);
      const types = new Set<string>();
      for (const activityId of page?.sessions[0]?.activities.map((item) => item.id) || []) {
        const activity = pkg.activities.find((item) => item.id === activityId);
        for (const block of activity?.blocks || []) {
          if (required.includes(String(block.type))) types.add(String(block.type));
        }
      }
      expect([...types].sort(), weekId).toEqual([...required].sort());
    }
  });

  it("wires the Week 4 AI session with unique ids and a mixed knowledge check before the exit", () => {
    const published = structuredClone(bundled);
    const week4 = published.weeks?.find((item) => item.id === "week-4");
    if (!week4?.metadata) throw new Error("missing week-4");
    week4.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-4");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-4-session"]);
    expect(ids).toEqual([
      "week-4-starter",
      "week-4-ai-intro",
      "week-4-ai-examples",
      "week-4-ai-or-not",
      "week-4-smart-devices",
      "week-4-smart-flow",
      "week-4-iot-and-ai",
      "week-4-robots",
      "week-4-robot-parts",
      "week-4-automation-vs-ai",
      "week-4-neural-networks",
      "week-4-nn-flow",
      "week-4-nn-training",
      "week-4-benefits-limitations",
      "week-4-game-npc",
      "week-4-smart-gaming",
      "week-4-warehouse-robot",
      "week-4-image-recognition",
      "week-4-knowledge-check",
      "week-4-reflection",
      "week-4-exit"
    ]);

    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const extensions = activities.filter((activity) => activity?.metadata?.activityType === "Extension");
    expect(extensions.map((activity) => activity?.id)).toEqual([
      "week-4-reflection"
    ]);
    expect(extensions.every((activity) => activity?.metadata?.title?.startsWith("Extension: "))).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
    for (const activity of activities) {
      for (const block of activity?.blocks || []) {
        const content = (block.content || {}) as { correctOptionId?: string; options?: Array<{ id: string }>; items?: Array<{ correctCategoryId: string }>; categories?: Array<{ id: string }> };
        if (block.type === "single-choice") {
          expect(content.options?.some((option) => option.id === content.correctOptionId), block.id).toBe(true);
        }
        if (block.type === "classification") {
          const categoryIds = new Set((content.categories || []).map((category) => category.id));
          expect(content.items?.every((item) => categoryIds.has(item.correctCategoryId)), block.id).toBe(true);
        }
      }
    }

    const allIds = pkg.activities.map((item) => item.id);
    expect(new Set(allIds).size).toBe(allIds.length);
    const questionIds = pkg.activities.flatMap((item) => (item.blocks || [])
      .map((block) => (block.content as { questionId?: string } | undefined)?.questionId)
      .filter(Boolean));
    expect(new Set(questionIds).size).toBe(questionIds.length);
  });

  it("wires the Week 5 VR/AR/printing session with unique ids and extension homework before the exit", () => {
    const published = structuredClone(bundled);
    const week5 = published.weeks?.find((item) => item.id === "week-5");
    if (!week5?.metadata) throw new Error("missing week-5");
    week5.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-5");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-5-session"]);
    expect(ids).toEqual([
      "week-5-starter",
      "week-5-recap-ai",
      "week-5-recap-tech",
      "week-5-vr-intro",
      "week-5-vr-kit",
      "week-5-vr-uses",
      "week-5-vr-or-not",
      "week-5-vr-limits",
      "week-5-ar-intro",
      "week-5-ar-devices",
      "week-5-ar-uses",
      "week-5-ar-or-not",
      "week-5-ar-limits",
      "week-5-compare-intro",
      "week-5-compare-sort",
      "week-5-compare-choose",
      "week-5-3d-intro",
      "week-5-3d-process",
      "week-5-3d-materials",
      "week-5-3d-uses",
      "week-5-3d-limits",
      "week-5-4d-intro",
      "week-5-4d-vs-3d",
      "week-5-4d-triggers",
      "week-5-4d-future",
      "week-5-pf-immersive",
      "week-5-pf-print",
      "week-5-pf-choose",
      "week-5-knowledge-check",
      "week-5-knowledge-check-b",
      "week-5-reflection",
      "week-5-exit"
    ]);

    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const extensions = activities.filter((activity) => activity?.metadata?.activityType === "Extension");
    expect(extensions.map((activity) => activity?.id)).toEqual(["week-5-reflection"]);
    expect(extensions.every((activity) => activity?.metadata?.title?.startsWith("Extension: "))).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
    for (const activity of activities) {
      for (const block of activity?.blocks || []) {
        const content = (block.content || {}) as {
          correctOptionId?: string;
          options?: Array<{ id: string }>;
          items?: Array<{ correctCategoryId: string }>;
          categories?: Array<{ id: string }>;
        };
        if (block.type === "single-choice") {
          expect(content.options?.some((option) => option.id === content.correctOptionId), block.id).toBe(true);
        }
        if (block.type === "classification") {
          const categoryIds = new Set((content.categories || []).map((category) => category.id));
          expect(content.items?.every((item) => categoryIds.has(item.correctCategoryId)), block.id).toBe(true);
        }
      }
    }
  });

  it("wires the Week 6 networking session with unique ids and extension homework before the exit", () => {
    const published = structuredClone(bundled);
    const week6 = published.weeks?.find((item) => item.id === "week-6");
    if (!week6?.metadata) throw new Error("missing week-6");
    week6.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-6");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-6-session"]);
    expect(ids).toEqual([
      "week-6-starter",
      "week-6-recap-connect",
      "week-6-5g-intro",
      "week-6-5g-latency",
      "week-6-5g-uses",
      "week-6-5g-limits",
      "week-6-5g-apply",
      "week-6-ipv6-intro",
      "week-6-ipv6-why",
      "week-6-ipv6-clarify",
      "week-6-ipv6-apply",
      "week-6-blockchain-intro",
      "week-6-blockchain-protect",
      "week-6-blockchain-uses",
      "week-6-blockchain-apply",
      "week-6-serverless-intro",
      "week-6-serverless-how",
      "week-6-serverless-pf",
      "week-6-serverless-apply",
      "week-6-sdwan-intro",
      "week-6-sdwan-how",
      "week-6-sdwan-pf",
      "week-6-sdwan-apply",
      "week-6-match-uses",
      "week-6-compare",
      "week-6-compare-explain",
      "week-6-knowledge-check",
      "week-6-knowledge-check-b",
      "week-6-reflection",
      "week-6-exit"
    ]);

    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const extensions = activities.filter((activity) => activity?.metadata?.activityType === "Extension");
    expect(extensions.map((activity) => activity?.id)).toEqual(["week-6-reflection"]);
    expect(extensions.every((activity) => activity?.metadata?.title?.startsWith("Extension: "))).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
    for (const activity of activities) {
      for (const block of activity?.blocks || []) {
        const content = (block.content || {}) as {
          correctOptionId?: string;
          options?: Array<{ id: string }>;
          items?: Array<{ correctCategoryId: string }>;
          categories?: Array<{ id: string }>;
        };
        if (block.type === "single-choice") {
          expect(content.options?.some((option) => option.id === content.correctOptionId), block.id).toBe(true);
        }
        if (block.type === "classification") {
          const categoryIds = new Set((content.categories || []).map((category) => category.id));
          expect(content.items?.every((item) => categoryIds.has(item.correctCategoryId)), block.id).toBe(true);
        }
      }
    }

    const allIds = pkg.activities.map((item) => item.id);
    expect(new Set(allIds).size).toBe(allIds.length);
    const questionIds = pkg.activities.flatMap((item) => (item.blocks || [])
      .map((block) => (block.content as { questionId?: string } | undefined)?.questionId)
      .filter(Boolean));
    expect(new Set(questionIds).size).toBe(questionIds.length);
  });


  it("wires the Week 7 drones/media session with unique ids and extension homework before the exit", () => {
    const published = structuredClone(bundled);
    const week7 = published.weeks?.find((item) => item.id === "week-7");
    if (!week7?.metadata) throw new Error("missing week-7");
    week7.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-7");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-7-session"]);
    expect(ids).toEqual([
      "week-7-starter",
      "week-7-recap-connect",
      "week-7-drone-intro",
      "week-7-drone-how",
      "week-7-drone-uses",
      "week-7-drone-limits",
      "week-7-drone-apply",
      "week-7-social-intro",
      "week-7-social-algo",
      "week-7-social-uses",
      "week-7-social-limits",
      "week-7-social-apply",
      "week-7-vlog-intro",
      "week-7-vlog-create",
      "week-7-vlog-uses",
      "week-7-vlog-apply",
      "week-7-match-uses",
      "week-7-pf-scenarios",
      "week-7-consolidate-map",
      "week-7-consolidate-check",
      "week-7-consolidate-write",
      "week-7-knowledge-check",
      "week-7-knowledge-check-b",
      "week-7-reflection",
      "week-7-exit"
    ]);

    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const extensions = activities.filter((activity) => activity?.metadata?.activityType === "Extension");
    expect(extensions.map((activity) => activity?.id)).toEqual(["week-7-reflection"]);
    expect(extensions.every((activity) => activity?.metadata?.title?.startsWith("Extension: "))).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
    for (const activity of activities) {
      for (const block of activity?.blocks || []) {
        const content = (block.content || {}) as {
          correctOptionId?: string;
          options?: Array<{ id: string }>;
          items?: Array<{ correctCategoryId: string }>;
          categories?: Array<{ id: string }>;
        };
        if (block.type === "single-choice") {
          expect(content.options?.some((option) => option.id === content.correctOptionId), block.id).toBe(true);
        }
        if (block.type === "classification") {
          const categoryIds = new Set((content.categories || []).map((category) => category.id));
          expect(content.items?.every((item) => categoryIds.has(item.correctCategoryId)), block.id).toBe(true);
        }
      }
    }

    const allIds = pkg.activities.map((item) => item.id);
    expect(new Set(allIds).size).toBe(allIds.length);
    const questionIds = pkg.activities.flatMap((item) => (item.blocks || [])
      .map((block) => (block.content as { questionId?: string } | undefined)?.questionId)
      .filter(Boolean));
    expect(new Set(questionIds).size).toBe(questionIds.length);
  });


  it("wires the Week 8 personal/business uses session with unique ids and extension homework before the exit", () => {
    const published = structuredClone(bundled);
    const week8 = published.weeks?.find((item) => item.id === "week-8");
    if (!week8?.metadata) throw new Error("missing week-8");
    week8.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-8");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-8-session"]);
    expect(ids).toEqual([
      "week-8-starter",
      "week-8-personal-business",
      "week-8-recap-uses",
      "week-8-personal-ai-iot",
      "week-8-personal-cloud-vr-ar",
      "week-8-personal-5g-media",
      "week-8-personal-apply",
      "week-8-business-ai-iot-cloud",
      "week-8-business-immersive-drones",
      "week-8-business-media-chain-serverless",
      "week-8-business-apply",
      "week-8-classify-context",
      "week-8-match-apps",
      "week-8-pf-dev-support",
      "week-8-pf-multiplayer-marketing",
      "week-8-pf-scenarios",
      "week-8-remote-feedback",
      "week-8-choose-fit",
      "week-8-both-contexts",
      "week-8-compare",
      "week-8-compare-write",
      "week-8-knowledge-check",
      "week-8-knowledge-check-b",
      "week-8-reflection",
      "week-8-exit"
    ]);
    expect(week8.relationships?.learningOutcomes).toEqual(["lo2"]);

    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const extensions = activities.filter((activity) => activity?.metadata?.activityType === "Extension");
    expect(extensions.map((activity) => activity?.id)).toEqual(["week-8-reflection"]);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
    for (const activity of activities) {
      expect(activity?.relationships?.learningOutcomes).toEqual(["lo2"]);
      for (const block of activity?.blocks || []) {
        const content = (block.content || {}) as {
          correctOptionId?: string;
          options?: Array<{ id: string }>;
          items?: Array<{ correctCategoryId: string }>;
          categories?: Array<{ id: string }>;
        };
        if (block.type === "single-choice") {
          expect(content.options?.some((option) => option.id === content.correctOptionId), block.id).toBe(true);
        }
        if (block.type === "classification") {
          const categoryIds = new Set((content.categories || []).map((category) => category.id));
          expect(content.items?.every((item) => categoryIds.has(item.correctCategoryId)), block.id).toBe(true);
        }
      }
    }
  });

  it("wires the Week 9 business objectives session with unique ids and a reflection", () => {
    const published = structuredClone(bundled);
    const week9 = published.weeks?.find((item) => item.id === "week-9");
    if (!week9?.metadata) throw new Error("missing week-9");
    week9.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-9");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-9-session"]);
    expect(ids).toEqual([
      "week-9-starter",
      "week-9-what-is-objective",
      "week-9-why-objectives",
      "week-9-problem-objective-solution",
      "week-9-marketing-reach",
      "week-9-marketing-promote",
      "week-9-marketing-personalise",
      "week-9-marketing-tech",
      "week-9-data-why",
      "week-9-data-behaviour",
      "week-9-data-patterns",
      "week-9-data-decisions",
      "week-9-service-needs",
      "week-9-service-response",
      "week-9-service-availability",
      "week-9-service-personal",
      "week-9-collab-employees",
      "week-9-collab-remote",
      "week-9-collab-sharing",
      "week-9-collab-locations",
      "week-9-scenario-retail",
      "week-9-scenario-health",
      "week-9-scenario-logistics",
      "week-9-scenario-games",
      "week-9-reflection"
    ]);
    expect(week9.relationships?.learningOutcomes).toEqual(["lo2"]);
    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
  });

  it("wires the Week 10 investment session with unique ids and a reflection", () => {
    const published = structuredClone(bundled);
    const week10 = published.weeks?.find((item) => item.id === "week-10");
    if (!week10?.metadata) throw new Error("missing week-10");
    week10.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-10");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-10-session"]);
    expect(ids).toEqual([
      "week-10-starter",
      "week-10-what-is-investment",
      "week-10-why-spend",
      "week-10-purchase-vs-invest",
      "week-10-consider-needs",
      "week-10-productivity-meaning",
      "week-10-productivity-more-work",
      "week-10-productivity-reduce-manual",
      "week-10-productivity-automation",
      "week-10-efficiency-meaning",
      "week-10-efficiency-waste",
      "week-10-efficiency-processes",
      "week-10-productivity-vs-efficiency",
      "week-10-growth-markets",
      "week-10-growth-customers",
      "week-10-growth-expand",
      "week-10-growth-scale",
      "week-10-competitive-meaning",
      "week-10-competitive-expectations",
      "week-10-competitive-improve",
      "week-10-competitive-respond",
      "week-10-invest-decide-a",
      "week-10-invest-decide-b",
      "week-10-invest-decide-c",
      "week-10-reflection"
    ]);
    expect(week10.relationships?.learningOutcomes).toEqual(["lo2"]);
    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
  });

  it("wires the Week 11 benefits session with unique ids and a reflection", () => {
    const published = structuredClone(bundled);
    const week11 = published.weeks?.find((item) => item.id === "week-11");
    if (!week11?.metadata) throw new Error("missing week-11");
    week11.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-11");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-11-session"]);
    expect(ids).toEqual([
      "week-11-starter",
      "week-11-ops-delays",
      "week-11-ops-processes",
      "week-11-ops-manual",
      "week-11-ops-resources",
      "week-11-sales-reach",
      "week-11-sales-experience",
      "week-11-sales-personalise",
      "week-11-sales-opportunities",
      "week-11-prod-more-tasks",
      "week-11-prod-repetitive",
      "week-11-prod-support",
      "week-11-prod-output",
      "week-11-cost-waste",
      "week-11-cost-energy",
      "week-11-cost-admin",
      "week-11-cost-maintenance",
      "week-11-brand-meaning",
      "week-11-brand-perception",
      "week-11-brand-innovation",
      "week-11-brand-trust",
      "week-11-measure-ways",
      "week-11-measure-before-after",
      "week-11-measure-mixed",
      "week-11-reflection"
    ]);
    expect(week11.relationships?.learningOutcomes).toEqual(["lo2"]);
    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
  });

  it("wires the Week 12 costs and drawbacks session with unique ids and a reflection", () => {
    const published = structuredClone(bundled);
    const week12 = published.weeks?.find((item) => item.id === "week-12");
    if (!week12?.metadata) throw new Error("missing week-12");
    week12.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-12");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-12-session"]);
    expect(ids).toEqual([
      "week-12-starter",
      "week-12-understand-costs",
      "week-12-initial-ongoing",
      "week-12-hardware-purchase",
      "week-12-hardware-install",
      "week-12-hardware-maintain",
      "week-12-software-licences",
      "week-12-software-integration",
      "week-12-software-hidden",
      "week-12-classify-costs",
      "week-12-why-training",
      "week-12-training-money",
      "week-12-training-productivity",
      "week-12-change-meaning",
      "week-12-resistance",
      "week-12-support-staff",
      "week-12-gradual",
      "week-12-disruption",
      "week-12-compatibility",
      "week-12-compare",
      "week-12-scenario-retail",
      "week-12-scenario-health",
      "week-12-scenario-logistics",
      "week-12-scenario-games",
      "week-12-reflection"
    ]);
    expect(week12.relationships?.learningOutcomes).toEqual(["lo2"]);
    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
    expect(new Set(ids).size).toBe(25);
  });

  it("wires the Week 13 risks session with unique ids and a reflection", () => {
    const published = structuredClone(bundled);
    const week13 = published.weeks?.find((item) => item.id === "week-13");
    if (!week13?.metadata) throw new Error("missing week-13");
    week13.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-13");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-13-session"]);
    expect(ids).toEqual([
      "week-13-starter",
      "week-13-risk-vs-problem",
      "week-13-likelihood-impact",
      "week-13-cost-vs-risk",
      "week-13-disruption-meaning",
      "week-13-redundancy",
      "week-13-availability-scenario",
      "week-13-classify-disruption",
      "week-13-data-loss-meaning",
      "week-13-backups",
      "week-13-recovery",
      "week-13-data-loss-scenario",
      "week-13-privacy-meaning",
      "week-13-privacy-vs-security",
      "week-13-privacy-scenarios",
      "week-13-classify-privacy",
      "week-13-security-meaning",
      "week-13-security-threats",
      "week-13-security-controls",
      "week-13-security-scenario",
      "week-13-data-ownership",
      "week-13-vendor-lockin",
      "week-13-scenario-mixed",
      "week-13-classify-risks",
      "week-13-reflection"
    ]);
    expect(week13.relationships?.learningOutcomes).toEqual(["lo2"]);
    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
    expect(new Set(ids).size).toBe(25);
  });

  it("wires the Week 14 legal and ethical session with unique ids and a reflection", () => {
    const published = structuredClone(bundled);
    const week14 = published.weeks?.find((item) => item.id === "week-14");
    if (!week14?.metadata) throw new Error("missing week-14");
    week14.metadata.status = "available";
    const page = weekPageFromPackage(published, "week-14");
    const ids = page?.sessions[0]?.activities.map((item) => item.id) || [];
    expect(page?.sessions.map((item) => item.id)).toEqual(["week-14-session"]);
    expect(ids).toEqual([
      "week-14-starter",
      "week-14-legal-meaning",
      "week-14-ethical-meaning",
      "week-14-legal-ethical-both",
      "week-14-data-protection-basics",
      "week-14-lawful-basis",
      "week-14-individual-rights",
      "week-14-breaches-special",
      "week-14-copyright-basics",
      "week-14-reuse-public",
      "week-14-open-source",
      "week-14-ip-classify",
      "week-14-patents-basics",
      "week-14-patents-not-ideas",
      "week-14-ip-emerging",
      "week-14-innovation-protect",
      "week-14-tracking-intro",
      "week-14-monitoring-lawful",
      "week-14-consent-notice",
      "week-14-collection-classify",
      "week-14-scenario-games",
      "week-14-scenario-retail",
      "week-14-scenario-logistics",
      "week-14-scenario-health",
      "week-14-reflection"
    ]);
    expect(week14.relationships?.learningOutcomes).toEqual(["lo2"]);
    const activities = ids.map((id) => pkg.activities.find((item) => item.id === id));
    expect(activities.every(Boolean)).toBe(true);
    const types = new Set(activities.flatMap((activity) => (activity?.blocks || []).map((block) => String(block.type))));
    for (const type of ["single-choice", "classification", "short-response", "reflection"]) {
      expect(types.has(type), type).toBe(true);
    }
    expect(new Set(ids).size).toBe(25);
  });

  it("hides planned session content while keeping the session placeholder", () => {
    const edited = structuredClone(bundled);
    const session = edited.sessions?.find((item) => item.id === "week-2-session");
    if (!session?.metadata) throw new Error("missing week-2-session");
    session.metadata.status = "planned";
    const page = weekPageFromPackage(edited, "week-2");
    expect(page?.sessions[0].accessible).toBe(false);
    expect(page?.sessions[0].activities).toEqual([]);
    expect(page?.sessions[0].summary).toBe("Not released yet");
  });

  it("keeps a bundled available session when live publication omits session status", () => {
    const live = structuredClone(bundled);
    for (const session of live.sessions || []) {
      if (session.metadata) delete session.metadata.status;
    }
    const page = weekPageFromPackage(runtimeContentPackage(live), "week-1");
    expect(page?.sessions[0].accessible).toBe(true);
    expect(page?.sessions[0].activities.length).toBeGreaterThan(0);
  });

  it("does not expose an available session inside a planned week", () => {
    const edited = structuredClone(bundled);
    const week = edited.weeks?.find((item) => item.id === "week-2");
    if (!week?.metadata) throw new Error("missing week-2");
    week.metadata.status = "planned";
    const page = weekPageFromPackage(edited, "week-2");
    expect(page?.sessions[0].accessible).toBe(false);
    expect(page?.sessions[0].activities).toEqual([]);
  });

  it("restores Week 1 starter questions from published blocks", () => {
    const restored = activityFromPackage(pkg, "week-1-welcome");
    expect(restored?.title).toBe("Welcome and starter");
    const sections = restored?.sections as Array<{ questions?: Array<{ prompt?: string }> }> | undefined;
    expect(sections?.[0]?.questions?.[0]?.prompt).toMatch(/emerging digital technology/i);
  });

  it("applies a mutated published title without reading another hub", () => {
    const edited = structuredClone(bundled);
    const activity = edited.activities?.find((item) => item.id === "week-1-welcome");
    if (!activity?.metadata) throw new Error("missing activity");
    activity.metadata.title = "Admin edited retrieval title";
    applyL2eCurriculum({
      source: "published",
      package: edited,
      state: { state: "PUBLISHED" }
    }, window);
    expect(window.__lpPublishedCurriculum).toBe(true);
    expect(document.body.dataset.curriculumSource).toBe("published");
    expect(window.__lpLivePackage).toBe(edited);
    expect(activityFromPackage(window.__lpPackage as ContentPackage, "week-1-welcome")?.title)
      .toBe("Admin edited retrieval title");
    expect((window.__lpPackage as ContentPackage).hub?.id).toBe("l2e-exploring-emerging-digital-technologies");
  });
});
