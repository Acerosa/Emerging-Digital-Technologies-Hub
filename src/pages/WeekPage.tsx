import {
  CompletionModal,
  InteractiveActivity,
  LoadingState,
  PracticeProgressPanel,
  WeekAccessGuard,
  WeekView,
  AuthoredHtml,
  aggregatePracticeProgress,
  applyPracticeResult,
  emptyPracticeProgress,
  isCatalogueReactType,
  questionIdFor,
  type ActivityBlockDocument,
  type ActivityDocument,
  type ActivityResult,
  type PracticeProgressAggregate
} from "@learning-platform/ui";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { getContentEngine } from "../content/engine";
import { activeContentPackage, liveContentPackage } from "../curriculum/apply-runtime";
import { weekPageFromPackage, type ContentPackage } from "../curriculum/from-package";
import { runtimeWeekForId, runtimeWeekForTeachingWeek } from "../curriculum/runtime-weeks";
import { createSitePath } from "../paths";

function normaliseBlockType(value: string | undefined): string {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/_/g, "-");
}

function persistableResponse(block: ActivityBlockDocument, result: ActivityResult): unknown {
  const type = normaliseBlockType(block.type);
  const responses = result.responses;
  if (type === "single-choice" || type === "option-cards") {
    if (responses && typeof responses === "object" && !Array.isArray(responses) && "optionId" in responses) {
      const optionId = (responses as { optionId?: string | null }).optionId;
      return optionId == null ? "" : optionId;
    }
    return responses == null ? "" : responses;
  }
  if (type === "short-response" || type === "reflection") {
    if (typeof responses === "string") return responses.trim();
    if (responses == null) return "";
    return String(responses).trim();
  }
  return responses && typeof responses === "object" ? responses : {};
}

function isScorableReactBlock(block: ActivityBlockDocument): boolean {
  const type = normaliseBlockType(block.type);
  return type === "single-choice" || type === "option-cards" || type === "classification";
}

function isCompletableReactBlock(block: ActivityBlockDocument): boolean {
  return isCatalogueReactType(block.type);
}

function blockScorableTotal(block: ActivityBlockDocument): number {
  const type = normaliseBlockType(block.type);
  if (type === "single-choice" || type === "option-cards") return 1;
  if (type === "classification") return ((block.content && block.content.items) || []).length;
  return 0;
}

function weekRequiredTotal(content: ContentPackage, weekId: string): number {
  const model = weekPageFromPackage(content, weekId);
  if (!model) return 0;
  let total = 0;
  for (const session of model.sessions) {
    for (const item of session.activities) {
      const activity = content.activities?.find((entry) => entry.id === item.id) as ActivityDocument | undefined;
      for (const block of activity?.blocks || []) {
        if (isCompletableReactBlock(block as ActivityBlockDocument)) total += 1;
      }
    }
  }
  return total;
}

function weekScorableTotal(content: ContentPackage, weekId: string): number {
  const model = weekPageFromPackage(content, weekId);
  if (!model) return 0;
  let total = 0;
  for (const session of model.sessions) {
    for (const item of session.activities) {
      const activity = content.activities?.find((entry) => entry.id === item.id) as ActivityDocument | undefined;
      for (const block of activity?.blocks || []) {
        total += blockScorableTotal(block as ActivityBlockDocument);
      }
    }
  }
  return total;
}

function draftResponsesFor(activity: ActivityDocument): Record<string, unknown> {
  const engine = getContentEngine();
  if (!engine.createDraftStore) return {};
  try {
    const draft = engine.createDraftStore(activity).load();
    return draft?.responses && typeof draft.responses === "object" ? draft.responses : {};
  } catch {
    return {};
  }
}

function draftSliceFromState(draft: { responses?: unknown; checked?: unknown } | null | undefined) {
  return {
    responses: draft?.responses && typeof draft.responses === "object" ? draft.responses as Record<string, unknown> : {},
    checked: draft?.checked && typeof draft.checked === "object" ? draft.checked as Record<string, boolean> : {}
  };
}

/** Rebuild in-hub practice panel state from hydrated draft `checked` flags (no stored marks). */
export function practiceStateFromCheckedDrafts(
  activities: ActivityDocument[],
  drafts: Record<string, { responses?: Record<string, unknown>; checked?: Record<string, boolean> }>
) {
  let restored = emptyPracticeProgress();
  for (const activity of activities) {
    const checked = drafts[activity.id]?.checked || {};
    const responses = drafts[activity.id]?.responses || {};
    for (const block of activity.blocks || []) {
      if (!isCompletableReactBlock(block as ActivityBlockDocument)) continue;
      const qid = questionIdFor(block as ActivityBlockDocument);
      if (!checked[qid]) continue;
      restored = applyPracticeResult(restored, qid, {
        completed: true,
        correct: null,
        attempts: 1,
        responses: responses[qid]
      });
    }
  }
  return restored;
}

function sameDraftSlice(
  current: { responses: Record<string, unknown>; checked: Record<string, boolean> } | undefined,
  next: { responses: Record<string, unknown>; checked: Record<string, boolean> }
) {
  return Boolean(
    current
    && JSON.stringify(current.responses) === JSON.stringify(next.responses)
    && JSON.stringify(current.checked) === JSON.stringify(next.checked)
  );
}

function adjacentWeekLink(
  root: string,
  teachingWeek: number,
  livePackage: ReturnType<typeof liveContentPackage>
) {
  const record = runtimeWeekForTeachingWeek(livePackage, teachingWeek);
  if (!record?.available) return null;
  return {
    label: `Week ${teachingWeek}`,
    href: createSitePath(root, `week-${teachingWeek}/`)
  };
}

export function weekPageOpenable(
  weekId: string,
  livePackage: ReturnType<typeof liveContentPackage>
): boolean {
  return runtimeWeekForId(livePackage, weekId)?.available === true;
}

export function WeekPage({
  weekId,
  root,
  pkg,
  platform,
  platformState
}: {
  weekId: string;
  root: string;
  pkg?: ContentPackage | null;
  platform?: unknown;
  platformState?: string;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const dismissedRef = useRef(false);
  /** True once the learner Checks in this page session — do not clobber with hydrate. */
  const liveProgressRef = useRef(false);
  const progressRef = useRef(emptyPracticeProgress());
  const [practice, setPractice] = useState<PracticeProgressAggregate>(
    aggregatePracticeProgress(emptyPracticeProgress(), { requiredBlocks: 0, scorableTotal: 0 })
  );
  const [completionOpen, setCompletionOpen] = useState(false);
  const [draftByActivity, setDraftByActivity] = useState<Record<string, {
    responses: Record<string, unknown>;
    checked: Record<string, boolean>;
  }>>({});
  const livePackage = liveContentPackage();
  const content = useMemo(() => activeContentPackage(pkg), [pkg]);
  const runtimeWeek = useMemo(
    () => runtimeWeekForId(livePackage, weekId),
    [livePackage, weekId]
  );
  const guardWeek = runtimeWeek || {
    id: weekId,
    teachingWeek: Number(weekId.replace("week-", "")) || 0,
    status: "",
    available: false,
    title: weekId
  };
  const model = useMemo(
    () => (content ? weekPageFromPackage(content, weekId) : null),
    [content, weekId]
  );
  const scorableTotal = useMemo(
    () => (content ? weekScorableTotal(content, weekId) : 0),
    [content, weekId]
  );
  const requiredTotal = useMemo(
    () => (content ? weekRequiredTotal(content, weekId) : 0),
    [content, weekId]
  );

  useEffect(() => {
    progressRef.current = emptyPracticeProgress();
    liveProgressRef.current = false;
    dismissedRef.current = false;
    setPractice(aggregatePracticeProgress(emptyPracticeProgress(), {
      requiredBlocks: requiredTotal,
      scorableTotal
    }));
    setCompletionOpen(false);
  }, [weekId, requiredTotal, scorableTotal]);

  const recordPracticeResult = useCallback((result: ActivityResult, block: ActivityBlockDocument) => {
    if (!result.completed) return;
    if (!isCompletableReactBlock(block) && !isScorableReactBlock(block)) return;

    liveProgressRef.current = true;
    progressRef.current = applyPracticeResult(progressRef.current, questionIdFor(block), result);
    const aggregate = aggregatePracticeProgress(progressRef.current, {
      requiredBlocks: requiredTotal,
      scorableTotal
    });
    setPractice(aggregate);

    // Full required-block coverage only — do not treat Core's early milestone cue
    // (completedCount >= 2 / scoredItems >= 2) as whole-week completion.
    if (result.completed && aggregate.complete && !dismissedRef.current) {
      setCompletionOpen(true);
    }
  }, [requiredTotal, scorableTotal]);

  useEffect(() => {
    if (!content || !model) return;
    const canHydrateRemote = platformState === "ready" || platformState === "no-assignments";
    if (!canHydrateRemote) return;
    let cancelled = false;
    const unsubscribers: Array<() => void> = [];
    const engine = getContentEngine();
    const activities = (model.sessions || []).flatMap((session) => (
      session.activities.map((item) => content.activities?.find((entry) => entry.id === item.id)).filter(Boolean)
    )) as ActivityDocument[];
    void Promise.all(activities.map(async (activity) => {
      try {
        if (!engine.createDraftStore) {
          return [activity.id, { responses: {}, checked: {} }] as const;
        }
        const store = engine.createDraftStore(activity, { platform });
        if (typeof store.subscribe === "function") {
          unsubscribers.push(store.subscribe((state: { responses?: unknown; checked?: unknown }) => {
            if (cancelled) return;
            const next = draftSliceFromState(state);
            setDraftByActivity((prev) => (
              sameDraftSlice(prev[activity.id], next) ? prev : { ...prev, [activity.id]: next }
            ));
          }));
        }
        const draft = store.hydrate ? await store.hydrate() : store.load();
        return [activity.id, draftSliceFromState(draft)] as const;
      } catch {
        return [activity.id, { responses: {}, checked: {} }] as const;
      }
    })).then((entries) => {
      if (cancelled) return;
      const nextDrafts = Object.fromEntries(entries);
      setDraftByActivity(nextDrafts);
      // Drafts restore checked work; rebuild the practice panel from those flags.
      // Do not overwrite Check results already recorded in this page session.
      if (liveProgressRef.current) return;
      const restored = practiceStateFromCheckedDrafts(activities, nextDrafts);
      progressRef.current = restored;
      setPractice(aggregatePracticeProgress(restored, {
        requiredBlocks: requiredTotal,
        scorableTotal
      }));
    });
    return () => {
      cancelled = true;
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [content, model, platform, platformState, requiredTotal, scorableTotal, weekId]);

  const sessions = useMemo(() => {
    if (!content || !model) return [];
    const engine = getContentEngine();
    return model.sessions.map((session) => ({
      ...session,
      activities: session.activities.map((item) => {
        const activity = content.activities?.find((entry) => entry.id === item.id) as ActivityDocument | undefined;
        if (!activity) return { html: "" };
        const draft = draftByActivity[activity.id];
        return {
          id: activity.id,
          children: (
            <InteractiveActivity
              activity={activity}
              platform={platform}
              initialResponses={draft?.responses || draftResponsesFor(activity)}
              initialChecked={draft?.checked}
              renderFallback={(block) => (
                <AuthoredHtml html={engine.renderBlock(block)} />
              )}
              onResult={(result: ActivityResult, block: ActivityBlockDocument) => {
                const article = mountRef.current?.querySelector(`[data-lp-activity="${activity.id}"]`);
                article?.dispatchEvent(new CustomEvent("lp-block-result", {
                  bubbles: true,
                  detail: {
                    questionId: questionIdFor(block),
                    response: persistableResponse(block, result),
                    completed: result.completed
                  }
                }));
                recordPracticeResult(result, block);
              }}
            />
          )
        };
      })
    }));
  }, [content, draftByActivity, model, platform, recordPracticeResult]);

  const activityBindKey = useMemo(
    () => (model?.sessions || []).map((session) => session.activities.map((item) => item.id).join(",")).join("|"),
    [model]
  );

  // Re-bind when session articles change. Do not re-bind because one activity's restored draft changed.
  useLayoutEffect(() => {
    const rootEl = mountRef.current;
    if (!content || !rootEl || !activityBindKey) return;

    getContentEngine().bindInteractive(rootEl, content, {
      sourcePage: window.location.pathname,
      platform: platform || (typeof window !== "undefined" ? window.LearningPlatform?.platform : undefined)
    });
  }, [activityBindKey, content, platform, weekId]);

  if (!content) {
    return <LoadingState message="Loading this week's sessions" />;
  }
  if (!model) {
    return <LoadingState message="This week has not been published yet." />;
  }

  const weekNumber = model.week.teachingWeek;
  const weekBadge = `Week ${weekNumber}: ${model.week.title}`;
  const previousWeek = adjacentWeekLink(root, weekNumber - 1, livePackage);
  const nextWeek = adjacentWeekLink(root, weekNumber + 1, livePackage);
  const summaryScore = scorableTotal > 0 ? {
    correct: practice.score.correct,
    total: Math.max(scorableTotal, practice.score.total, 1)
  } : undefined;
  const coverage = practice.completion;
  const practiceComplete = practice.complete;

  function closeCompletion() {
    dismissedRef.current = true;
    setCompletionOpen(false);
  }

  return (
    <WeekAccessGuard week={guardWeek}>
      <div
        data-lp-mount=""
        data-lp-week-page=""
        data-lp-platform-state={platformState || ""}
        ref={mountRef}
      >
        <WeekView
          week={{
            id: model.week.id,
            teachingWeek: weekNumber,
            title: model.week.title,
            subtitle: model.week.subtitle,
            status: guardWeek.status || model.week.status
          }}
          learningOutcomes={model.learningOutcomes}
          context={{
            type: "assignment",
            contextType: "assignment",
            heading: "Teaching context",
            description: "Formative learning for Exploring New and Emerging Digital Technologies (M/618/3683). This is not Gateway assignment evidence.",
            items: [
              { label: "Qualification", value: "Gateway Level 2 Digital and IT Skills" },
              { label: "Unit", value: "Exploring New and Emerging Digital Technologies (M/618/3683)" },
              { label: "Week", value: weekBadge }
            ]
          }}
          features={{
            showTitle: false,
            showAssignmentContext: true,
            showProjectContext: false,
            showExamContext: false
          }}
          previousWeek={previousWeek}
          nextWeek={nextWeek}
          sessions={sessions}
        />
        <PracticeProgressPanel
          title="Practice progress"
          badge={weekBadge}
          score={summaryScore}
          progress={coverage}
          completed={practiceComplete}
          message="Checked items restore after refresh from your saved practice. Marks reappear when you Check again. Formative practice only — not Gateway assignment evidence."
          defaultCollapsed
        />
        <CompletionModal
          open={completionOpen && practiceComplete}
          title="Week practice complete"
          badge={weekBadge}
          score={summaryScore}
          progress={coverage}
          message="You have checked every practice item for this week. Keep reviewing if you want. This is formative feedback, not Gateway assignment evidence."
          onClose={closeCompletion}
          onNext={closeCompletion}
          nextLabel="Continue"
        />
      </div>
    </WeekAccessGuard>
  );
}

/** Exported for focused tests — mirrors the WeekPage draft payload mapping. */
export { persistableResponse };
