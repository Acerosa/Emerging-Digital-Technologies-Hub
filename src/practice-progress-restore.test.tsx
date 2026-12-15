import { describe, expect, it } from "vitest";
import {
  aggregatePracticeProgress,
  isCatalogueReactType
} from "@learning-platform/ui";
import pkg from "../content/l2e-exploring-emerging-digital-technologies/package.json";
import type { ActivityDocument, ContentPackage } from "./curriculum/from-package";
import { practiceStateFromCheckedDrafts } from "./pages/WeekPage";

const content = pkg as ContentPackage;

describe("practiceStateFromCheckedDrafts", () => {
  it("restores completed practice blocks from checked draft flags without inventing marks", () => {
    const welcome = content.activities?.find((activity) => activity.id === "week-1-welcome") as ActivityDocument;
    expect(welcome).toBeTruthy();
    const completable = (welcome.blocks || []).filter((block) => isCatalogueReactType(block.type));
    expect(completable.length).toBeGreaterThan(0);
    const firstId = completable[0].id;

    const restored = practiceStateFromCheckedDrafts([welcome], {
      "week-1-welcome": {
        responses: { [firstId]: "b" },
        checked: { [firstId]: true }
      }
    });

    expect(restored.completed[firstId]).toBe(true);
    expect(Object.keys(restored.scores)).toHaveLength(0);

    const aggregate = aggregatePracticeProgress(restored, {
      requiredBlocks: 20,
      scorableTotal: 57
    });
    expect(aggregate.completedCount).toBe(1);
    expect(aggregate.complete).toBe(false);
    expect(aggregate.score.correct).toBe(0);
    expect(aggregate.score.total).toBe(57);
  });

  it("ignores activities with no checked blocks", () => {
    const welcome = content.activities?.find((activity) => activity.id === "week-1-welcome") as ActivityDocument;
    const restored = practiceStateFromCheckedDrafts([welcome], {
      "week-1-welcome": { responses: {}, checked: {} }
    });
    expect(Object.values(restored.completed).filter(Boolean)).toHaveLength(0);
  });
});
