import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import pkg from "../content/l2e-exploring-emerging-digital-technologies/package.json";
import { L2eNavigation } from "./components/L2eNavigation";
import type { ContentPackage } from "./curriculum/from-package";
import { configureBundledPackage, runtimeContentPackage } from "./curriculum/runtime-weeks";
import { HomePage } from "./pages/HomePage";
import { WeekPage } from "./pages/WeekPage";
import { buildL2eNavigation } from "./paths";

const bundled = pkg as ContentPackage;

beforeAll(() => {
  configureBundledPackage(bundled);
});

afterEach(() => {
  cleanup();
  delete window.__lpPackage;
  delete window.__lpLivePackage;
  delete window.__lpPublishedCurriculum;
});

function withWeekStatus(source: ContentPackage, updates: Record<string, string>): ContentPackage {
  const clone = structuredClone(source);
  for (const week of clone.weeks || []) {
    if (updates[week.id] && week.metadata) week.metadata.status = updates[week.id];
  }
  return clone;
}

function applyLiveCurriculum(live: ContentPackage) {
  window.__lpLivePackage = live;
  window.__lpPackage = runtimeContentPackage(live);
}

describe("L2E shared week visibility", () => {
  it("A — available week is linked in navigation, home and direct route", () => {
    const live = withWeekStatus(bundled, { "week-2": "available" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 2" })).toBeTruthy();
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    expect(within(screen.getByRole("navigation", { name: "Main navigation" })).getByRole("link", { name: /Week 2/ })).toBeTruthy();
    cleanup();

    render(<WeekPage weekId="week-2" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.getByText("Teaching context")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
  });

  it("B — planned week is locked in navigation, home and direct route", () => {
    const live = withWeekStatus(bundled, { "week-1": "planned" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.queryByRole("link", { name: "Open Week 1" })).toBeNull();
    expect(screen.getByText("Week 1")).toBeTruthy();
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).queryByRole("link", { name: /^Week 1(?!\d)/ })).toBeNull();
    expect(within(nav).getByText(/^Week 1$/)).toBeTruthy();
    cleanup();

    render(<WeekPage weekId="week-1" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
  });

  it("C — make available unlocks navigation after runtime reload", () => {
    const planned = withWeekStatus(bundled, { "week-1": "planned" });
    const available = withWeekStatus(bundled, { "week-1": "available" });

    const { rerender } = render(<HomePage root="." livePackage={planned} />);
    expect(screen.queryByRole("link", { name: "Open Week 1" })).toBeNull();
    rerender(<HomePage root="." livePackage={available} />);
    expect(screen.getByRole("link", { name: "Open Week 1" })).toBeTruthy();
  });

  it("D — hide from learners locks navigation, home and direct route", () => {
    const available = withWeekStatus(bundled, { "week-3": "available" });
    const planned = withWeekStatus(bundled, { "week-3": "planned" });

    const { rerender: rerenderHome } = render(<HomePage root="." livePackage={available} />);
    expect(screen.getByRole("link", { name: "Open Week 3" })).toBeTruthy();
    rerenderHome(<HomePage root="." livePackage={planned} />);
    expect(screen.queryByRole("link", { name: "Open Week 3" })).toBeNull();
    cleanup();

    applyLiveCurriculum(planned);
    render(<WeekPage weekId="week-3" root=".." pkg={runtimeContentPackage(planned)} />);
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
  });

  it("E — non-sequential availability matches hosted publication shape", () => {
    const live = withWeekStatus(bundled, {
      "week-1": "planned",
      "week-2": "available",
      "week-3": "available"
    });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.queryByRole("link", { name: "Open Week 1" })).toBeNull();
    expect(screen.getByRole("link", { name: "Open Week 2" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Open Week 3" })).toBeTruthy();
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).queryByRole("link", { name: /^Week 1/ })).toBeNull();
    expect(within(nav).getByRole("link", { name: /Week 2/ })).toBeTruthy();
    expect(within(nav).getByRole("link", { name: /Week 3/ })).toBeTruthy();
  });

  it("F — platform publication status overrides bundled fallback", () => {
    const livePlanned = withWeekStatus(bundled, { "week-2": "planned" });
    expect(runtimeContentPackage(livePlanned).weeks?.find((week) => week.id === "week-2")?.metadata?.status)
      .toBe("planned");

    render(<HomePage root="." livePackage={livePlanned} />);
    expect(screen.queryByRole("link", { name: "Open Week 2" })).toBeNull();
    cleanup();

    const liveAvailable = withWeekStatus(bundled, { "week-2": "available" });
    render(<HomePage root="." livePackage={liveAvailable} />);
    expect(screen.getByRole("link", { name: "Open Week 2" })).toBeTruthy();
  });

  it("H — Week 4 ships planned and stays locked until the publication makes it available", () => {
    expect(bundled.weeks?.find((week) => week.id === "week-4")?.metadata?.status).toBe("planned");
    const live = structuredClone(bundled);
    live.weeks = (live.weeks || []).filter((week) => week.id !== "week-4");
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.queryByRole("link", { name: "Open Week 4" })).toBeNull();
    expect(screen.getByText("Week 4")).toBeTruthy();
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).queryByRole("link", { name: /Week 4/ })).toBeNull();
    expect(within(nav).getByText(/Week 4/)).toBeTruthy();
    cleanup();

    render(<WeekPage weekId="week-4" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
  });

  it("H2 — Week 5 ships planned and stays locked until the publication makes it available", () => {
    expect(bundled.weeks?.find((week) => week.id === "week-5")?.metadata?.status).toBe("planned");
    const live = structuredClone(bundled);
    live.weeks = (live.weeks || []).filter((week) => week.id !== "week-5");
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.queryByRole("link", { name: "Open Week 5" })).toBeNull();
    expect(screen.getByText("Week 5")).toBeTruthy();
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).queryByRole("link", { name: /Week 5/ })).toBeNull();
    expect(within(nav).getByText(/Week 5/)).toBeTruthy();
    cleanup();

    render(<WeekPage weekId="week-5" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
  });

  it("I — published Week 4 follows Week 3, loads its activities and gives formative feedback", async () => {
    const live = withWeekStatus(bundled, { "week-3": "available", "week-4": "available" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 4" }).getAttribute("href")).toBe("./week-4/");
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const weekLinks = within(nav).getAllByRole("link").map((link) => link.textContent || "").filter((text) => /Week \d/.test(text));
    expect(weekLinks.findIndex((text) => /Week 4/.test(text))).toBe(weekLinks.findIndex((text) => /Week 3/.test(text)) + 1);
    cleanup();

    const { container } = render(<WeekPage weekId="week-4" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Week 4 session" })).toBeTruthy();
    expect(container.querySelectorAll("[data-lp-activity^='week-4-']").length).toBe(21);

    const article = await waitFor(() => {
      const node = container.querySelector('[data-lp-activity="week-4-ai-intro"]');
      expect(node?.getAttribute("data-lp-bound")).toBe("week-4-ai-intro");
      return node as HTMLElement;
    });
    fireEvent.click(within(article).getAllByRole("radio", { name: /Any program that runs on a computer/ })[0]);
    fireEvent.click(within(article).getAllByRole("button", { name: "Check answer" })[0]);
    await waitFor(() => {
      expect(within(article).getByText(/Not every program is AI/)).toBeTruthy();
    });
  });

  it("I2 — published Week 5 follows Week 4, loads its activities and gives formative feedback", async () => {
    const live = withWeekStatus(bundled, { "week-4": "available", "week-5": "available" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 5" }).getAttribute("href")).toBe("./week-5/");
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const weekLinks = within(nav).getAllByRole("link").map((link) => link.textContent || "").filter((text) => /Week \d/.test(text));
    expect(weekLinks.findIndex((text) => /Week 5/.test(text))).toBe(weekLinks.findIndex((text) => /Week 4/.test(text)) + 1);
    cleanup();

    const { container } = render(<WeekPage weekId="week-5" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Week 5 session" })).toBeTruthy();
    expect(container.querySelectorAll("[data-lp-activity^='week-5-']").length).toBe(32);

    const article = await waitFor(() => {
      const node = container.querySelector('[data-lp-activity="week-5-vr-intro"]');
      expect(node?.getAttribute("data-lp-bound")).toBe("week-5-vr-intro");
      return node as HTMLElement;
    });
    fireEvent.click(within(article).getAllByRole("radio", { name: /Any video watched on a phone screen/ })[0]);
    fireEvent.click(within(article).getAllByRole("button", { name: "Check answer" })[0]);
    await waitFor(() => {
      expect(within(article).getByText(/Watching a normal video/)).toBeTruthy();
    });
  });

  it("H3 — Week 6 ships planned and stays locked until the publication makes it available", () => {
    expect(bundled.weeks?.find((week) => week.id === "week-6")?.metadata?.status).toBe("planned");
    const live = structuredClone(bundled);
    live.weeks = (live.weeks || []).filter((week) => week.id !== "week-6");
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.queryByRole("link", { name: "Open Week 6" })).toBeNull();
    expect(screen.getByText("Week 6")).toBeTruthy();
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).queryByRole("link", { name: /Week 6/ })).toBeNull();
    expect(within(nav).getByText(/Week 6/)).toBeTruthy();
    cleanup();

    render(<WeekPage weekId="week-6" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
  });

  it("I3 — published Week 6 follows Week 5, loads its activities and gives formative feedback", async () => {
    const live = withWeekStatus(bundled, { "week-5": "available", "week-6": "available" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 6" }).getAttribute("href")).toBe("./week-6/");
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const weekLinks = within(nav).getAllByRole("link").map((link) => link.textContent || "").filter((text) => /Week \d/.test(text));
    expect(weekLinks.findIndex((text) => /Week 6/.test(text))).toBe(weekLinks.findIndex((text) => /Week 5/.test(text)) + 1);
    cleanup();

    const { container } = render(<WeekPage weekId="week-6" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Week 6 session" })).toBeTruthy();
    expect(container.querySelectorAll("[data-lp-activity^='week-6-']").length).toBe(30);

    const article = await waitFor(() => {
      const node = container.querySelector('[data-lp-activity="week-6-5g-intro"]');
      expect(node?.getAttribute("data-lp-bound")).toBe("week-6-5g-intro");
      return node as HTMLElement;
    });
    fireEvent.click(within(article).getAllByRole("radio", { name: /Five free games online/ })[0]);
    fireEvent.click(within(article).getAllByRole("button", { name: "Check answer" })[0]);
    await waitFor(() => {
      expect(within(article).getByText(/Expand the acronym/)).toBeTruthy();
    });
  });


  it("H4 — Week 7 ships planned and stays locked until the publication makes it available", () => {
    expect(bundled.weeks?.find((week) => week.id === "week-7")?.metadata?.status).toBe("planned");
    const live = structuredClone(bundled);
    live.weeks = (live.weeks || []).filter((week) => week.id !== "week-7");
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.queryByRole("link", { name: "Open Week 7" })).toBeNull();
    expect(screen.getByText("Week 7")).toBeTruthy();
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).queryByRole("link", { name: /Week 7/ })).toBeNull();
    expect(within(nav).getByText(/Week 7/)).toBeTruthy();
    cleanup();

    render(<WeekPage weekId="week-7" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
  });

  it("I4 — published Week 7 follows Week 6, loads its activities and gives formative feedback", async () => {
    const live = withWeekStatus(bundled, { "week-6": "available", "week-7": "available" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 7" }).getAttribute("href")).toBe("./week-7/");
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const weekLinks = within(nav).getAllByRole("link").map((link) => link.textContent || "").filter((text) => /Week \d/.test(text));
    expect(weekLinks.findIndex((text) => /Week 7/.test(text))).toBe(weekLinks.findIndex((text) => /Week 6/.test(text)) + 1);
    cleanup();

    const { container } = render(<WeekPage weekId="week-7" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Week 7 session" })).toBeTruthy();
    expect(container.querySelectorAll("[data-lp-activity^='week-7-']").length).toBe(25);

    const article = await waitFor(() => {
      const node = container.querySelector('[data-lp-activity="week-7-drone-intro"]');
      expect(node?.getAttribute("data-lp-bound")).toBe("week-7-drone-intro");
      return node as HTMLElement;
    });
    fireEvent.click(within(article).getAllByRole("radio", { name: /A type of spreadsheet formula/ })[0]);
    fireEvent.click(within(article).getAllByRole("button", { name: "Check answer" })[0]);
    await waitFor(() => {
      expect(within(article).getByText(/Keep the outline simple/)).toBeTruthy();
    });
  }, 20000);


  it("H5 — Week 8 ships planned and stays locked until the publication makes it available", () => {
    expect(bundled.weeks?.find((week) => week.id === "week-8")?.metadata?.status).toBe("planned");
    const live = structuredClone(bundled);
    live.weeks = (live.weeks || []).filter((week) => week.id !== "week-8");
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.queryByRole("link", { name: "Open Week 8" })).toBeNull();
    expect(screen.getByText("Week 8")).toBeTruthy();
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(within(nav).queryByRole("link", { name: /Week 8/ })).toBeNull();
    expect(within(nav).getByText(/Week 8/)).toBeTruthy();
    cleanup();

    render(<WeekPage weekId="week-8" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
  });

  it("I5 — published Week 8 follows Week 7, loads its activities and gives formative feedback", async () => {
    const live = withWeekStatus(bundled, { "week-7": "available", "week-8": "available" });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 8" }).getAttribute("href")).toBe("./week-8/");
    cleanup();

    render(<L2eNavigation items={buildL2eNavigation(".", live)} brandTitle="L2E" />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    const weekLinks = within(nav).getAllByRole("link").map((link) => link.textContent || "").filter((text) => /Week \d/.test(text));
    expect(weekLinks.findIndex((text) => /Week 8/.test(text))).toBe(weekLinks.findIndex((text) => /Week 7/.test(text)) + 1);
    cleanup();

    const { container } = render(<WeekPage weekId="week-8" root=".." pkg={runtimeContentPackage(live)} />);
    expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Week 8 session" })).toBeTruthy();
    expect(container.querySelectorAll("[data-lp-activity^='week-8-']").length).toBe(25);

    const article = await waitFor(() => {
      const node = container.querySelector('[data-lp-activity="week-8-personal-business"]');
      expect(node?.getAttribute("data-lp-bound")).toBe("week-8-personal-business");
      return node as HTMLElement;
    });
    fireEvent.click(within(article).getAllByRole("radio", { name: /A studio runs AI tools to analyse thousands of support tickets/ })[0]);
    fireEvent.click(within(article).getAllByRole("button", { name: "Check answer" })[0]);
    await waitFor(() => {
      expect(within(article).getByText(/Personal use is for an individual's own life/)).toBeTruthy();
    });
  });

  it("H6 — Weeks 9 to 17 ship planned and stay locked until publication makes them available", () => {
    for (const weekId of [
      "week-9",
      "week-10",
      "week-11",
      "week-12",
      "week-13",
      "week-14",
      "week-15",
      "week-16",
      "week-17"
    ] as const) {
      expect(bundled.weeks?.find((week) => week.id === weekId)?.metadata?.status).toBe("planned");
      const live = structuredClone(bundled);
      live.weeks = (live.weeks || []).filter((week) => week.id !== weekId);
      applyLiveCurriculum(live);

      const label = `Week ${weekId.replace("week-", "")}`;
      render(<HomePage root="." livePackage={live} />);
      expect(screen.queryByRole("link", { name: `Open ${label}` })).toBeNull();
      expect(screen.getByText(label)).toBeTruthy();
      cleanup();

      render(<WeekPage weekId={weekId} root=".." pkg={runtimeContentPackage(live)} />);
      expect(screen.getByRole("heading", { name: "Week not available yet" })).toBeTruthy();
      cleanup();
    }
  });

  it("I6 — published Weeks 9 to 12 load in order with formative feedback", async () => {
    const live = withWeekStatus(bundled, {
      "week-8": "available",
      "week-9": "available",
      "week-10": "available",
      "week-11": "available",
      "week-12": "available"
    });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 9" }).getAttribute("href")).toBe("./week-9/");
    expect(screen.getByRole("link", { name: "Open Week 10" }).getAttribute("href")).toBe("./week-10/");
    expect(screen.getByRole("link", { name: "Open Week 11" }).getAttribute("href")).toBe("./week-11/");
    expect(screen.getByRole("link", { name: "Open Week 12" }).getAttribute("href")).toBe("./week-12/");
    cleanup();

    for (const [weekId, activityId, wrongOption, feedback] of [
      ["week-9", "week-9-what-is-objective", /Buy twenty new tablet computers/, /Not quite\. The other options are actions or purchases/],
      ["week-10", "week-10-what-is-investment", /Spending money with no plan or purpose/, /Not quite\. Investment has a purpose/],
      ["week-11", "week-11-ops-delays", /The shop buys more scanners than it needs/, /Not quite\. Buying scanners and choosing suppliers/],
      ["week-12", "week-12-starter", /What improved after the organisation adopted the technology/, /Not quite\. Benefits after adoption were Week 11/]
    ] as const) {
      const { container } = render(<WeekPage weekId={weekId} root=".." pkg={runtimeContentPackage(live)} />);
      expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
      expect(screen.getByRole("heading", { name: `${weekId.replace("week-", "Week ")} session` })).toBeTruthy();
      expect(container.querySelectorAll(`[data-lp-activity^='${weekId}-']`).length).toBe(25);

      const article = await waitFor(() => {
        const node = container.querySelector(`[data-lp-activity="${activityId}"]`);
        expect(node?.getAttribute("data-lp-bound")).toBe(activityId);
        return node as HTMLElement;
      });
      fireEvent.click(within(article).getAllByRole("radio", { name: wrongOption })[0]);
      fireEvent.click(within(article).getAllByRole("button", { name: "Check answer" })[0]);
      await waitFor(() => {
        expect(within(article).getByText(feedback)).toBeTruthy();
      });
      cleanup();
    }
  }, 20000);

  it("I7 — published Weeks 13 and 14 load with formative feedback while staying planned in source", async () => {
    expect(bundled.weeks?.find((week) => week.id === "week-13")?.metadata?.status).toBe("planned");
    expect(bundled.weeks?.find((week) => week.id === "week-14")?.metadata?.status).toBe("planned");
    const live = withWeekStatus(bundled, {
      "week-13": "available",
      "week-14": "available"
    });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 13" }).getAttribute("href")).toBe("./week-13/");
    expect(screen.getByRole("link", { name: "Open Week 14" }).getAttribute("href")).toBe("./week-14/");
    cleanup();

    for (const [weekId, activityId, wrongOption, feedback] of [
      ["week-13", "week-13-starter", /Paying for a system removes every chance that anything could go wrong later/, /Not quite\. Paying and training do not remove later risks/],
      ["week-14", "week-14-starter", /Hardware shelf capacity is the only question that ever matters/, /Not quite\. Shelf counts, fashion and purchase price alone/]
    ] as const) {
      const { container } = render(<WeekPage weekId={weekId} root=".." pkg={runtimeContentPackage(live)} />);
      expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
      expect(screen.getByRole("heading", { name: `${weekId.replace("week-", "Week ")} session` })).toBeTruthy();
      expect(container.querySelectorAll(`[data-lp-activity^='${weekId}-']`).length).toBe(25);

      const article = await waitFor(() => {
        const node = container.querySelector(`[data-lp-activity="${activityId}"]`);
        expect(node?.getAttribute("data-lp-bound")).toBe(activityId);
        return node as HTMLElement;
      });
      fireEvent.click(within(article).getAllByRole("radio", { name: wrongOption })[0]);
      fireEvent.click(within(article).getAllByRole("button", { name: "Check answer" })[0]);
      await waitFor(() => {
        expect(within(article).getByText(feedback)).toBeTruthy();
      });
      cleanup();
    }
  }, 20000);

  it("I8 — published Weeks 15 to 17 load with formative feedback while staying planned in source", async () => {
    expect(bundled.weeks?.find((week) => week.id === "week-15")?.metadata?.status).toBe("planned");
    expect(bundled.weeks?.find((week) => week.id === "week-16")?.metadata?.status).toBe("planned");
    expect(bundled.weeks?.find((week) => week.id === "week-17")?.metadata?.status).toBe("planned");
    const live = withWeekStatus(bundled, {
      "week-15": "available",
      "week-16": "available",
      "week-17": "available"
    });
    applyLiveCurriculum(live);

    render(<HomePage root="." livePackage={live} />);
    expect(screen.getByRole("link", { name: "Open Week 15" }).getAttribute("href")).toBe("./week-15/");
    expect(screen.getByRole("link", { name: "Open Week 16" }).getAttribute("href")).toBe("./week-16/");
    expect(screen.getByRole("link", { name: "Open Week 17" }).getAttribute("href")).toBe("./week-17/");
    cleanup();

    for (const [weekId, activityId, wrongOption, feedback] of [
      [
        "week-15",
        "week-15-sector-or-organisation",
        /One named organisation only, such as a single hospital trust/,
        /Not quite\. A single trust is an organisation/
      ],
      [
        "week-16",
        "week-16-starter",
        /Artificial intelligence is banned in every UK hospital/,
        /Not quite\. The sentence is weak/
      ],
      [
        "week-17",
        "week-17-starter",
        /A self-checkout includes a scanner, a screen and a payment reader/,
        /Not quite\. Features and purchases describe the tool/
      ]
    ] as const) {
      const { container } = render(<WeekPage weekId={weekId} root=".." pkg={runtimeContentPackage(live)} />);
      expect(screen.queryByRole("heading", { name: "Week not available yet" })).toBeNull();
      expect(screen.getByRole("heading", { name: `${weekId.replace("week-", "Week ")} session` })).toBeTruthy();
      expect(container.querySelectorAll(`[data-lp-activity^='${weekId}-']`).length).toBe(25);

      const article = await waitFor(() => {
        const node = container.querySelector(`[data-lp-activity="${activityId}"]`);
        expect(node?.getAttribute("data-lp-bound")).toBe(activityId);
        return node as HTMLElement;
      });
      fireEvent.click(within(article).getAllByRole("radio", { name: wrongOption })[0]);
      fireEvent.click(within(article).getAllByRole("button", { name: "Check answer" })[0]);
      await waitFor(() => {
        expect(within(article).getByText(feedback)).toBeTruthy();
      });
      cleanup();
    }
  }, 30000);
  it("G — hub isolation: L2E package does not expose Unit 3 week ids", () => {
    expect(bundled.hub?.id).toBe("l2e-exploring-emerging-digital-technologies");
    expect(bundled.weeks?.every((week) => week.id.startsWith("week-"))).toBe(true);
    expect(bundled.weeks?.some((week) => /cyber|unit-3|ocr/i.test(String(week.metadata?.title)))).toBe(false);
  });
});
