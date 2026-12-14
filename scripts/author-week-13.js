#!/usr/bin/env node
"use strict";

/**
 * Author Week 13: Risks of emerging technologies.
 * Internal mapping: learning outcome LO2, assessment criterion AC2.2
 * (risks including service disruption, data loss, privacy, security and
 * data ownership). Criterion codes stay in this comment and are not
 * written into learner-facing copy.
 *
 * Regenerates week-13 activities, session, week row and package.json.
 * Only week-13-* activities and the week-13 session/week rows are replaced.
 * Weeks 1–12, their activity IDs and marking keys are left unchanged.
 *
 * Week 12 taught costs and drawbacks of introducing technology. This week
 * teaches risks: what might go wrong with availability, data, privacy,
 * security and ownership. It does not deep-dive UK data-protection law
 * (that belongs to Week 14).
 */

const fs = require("node:fs");
const path = require("node:path");
const content = require("@learning-platform/content");

const ROOT = path.join(__dirname, "..", "content", "l2e-exploring-emerging-digital-technologies");
const packagePath = path.join(ROOT, "package.json");

function envelope(schema, id, version, metadata, relationships, extra) {
  return {
    schema,
    schemaVersion: "0.1.0",
    id,
    version,
    metadata: metadata || {},
    relationships: relationships || {},
    ...extra
  };
}

function block(id, type, body) {
  return envelope("lp.content.block", id, "0.1.0", {}, {}, { type, content: body });
}

function activity(id, title, summary, activityType, blocks, minutes) {
  return envelope(
    "lp.content.activity",
    id,
    "0.1.0",
    {
      title,
      status: "available",
      summary,
      href: null,
      difficulty: "standard",
      estimatedDurationMinutes: minutes || 10,
      activityType,
      topics: []
    },
    {
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      questions: [],
      assets: [],
      prerequisites: []
    },
    { blocks }
  );
}

function heading(id, text) {
  return block(id, "heading", { text, level: 2 });
}

function para(id, text) {
  return block(id, "paragraph", { text });
}

function callout(id, title, text) {
  return block(id, "callout", { tone: "info", title, text });
}

function sc(id, prompt, options, correctOptionId, correct, incorrect) {
  return block(id, "single-choice", {
    formative: true,
    questionId: id,
    prompt,
    options: options.map((label, index) => ({
      id: String.fromCharCode(97 + index),
      label
    })),
    correctOptionId,
    feedback: {
      correct,
      incorrect: incorrect || correct
    },
    sourceType: "single"
  });
}

function classify(id, prompt, categories, items, feedback) {
  return block(id, "classification", {
    formative: true,
    questionId: id,
    prompt,
    categories,
    items,
    feedback: {
      correct: feedback.correct,
      incorrect: feedback.incorrect
    }
  });
}

function short(id, prompt, guidance, minChars) {
  return block(id, "short-response", {
    formative: true,
    questionId: id,
    prompt,
    guidance,
    minChars: minChars == null ? 200 : minChars
  });
}

function reflection(id, prompt, minChars, guidance) {
  const body = {
    formative: true,
    questionId: id,
    prompt,
    minChars: minChars == null ? 500 : minChars
  };
  if (guidance) body.guidance = guidance;
  return block(id, "reflection", body);
}

function mc(slug, n, prompt, correctText, wrong, pos, ok, bad) {
  const options = wrong.slice();
  options.splice(pos, 0, correctText);
  return sc(`${slug}-q${n}`, prompt, options, String.fromCharCode(97 + pos), ok, bad);
}

function build(slug, title, summary, type, minutes, intro, questions) {
  const blocks = [heading(`${slug}-h`, title)];
  let p = 0;
  let c = 0;
  for (const part of intro) {
    if (typeof part === "string") {
      p += 1;
      blocks.push(para(`${slug}-p${p}`, part));
    } else {
      c += 1;
      blocks.push(callout(`${slug}-c${c}`, part.title, part.text));
    }
  }
  return activity(slug, title, summary, type, [...blocks, ...questions], minutes);
}

const week13Activities = [
  // ---------------------------------------------------------------------------
  // 1. Understanding technology risks (4)
  // ---------------------------------------------------------------------------
  build(
    "week-13-starter",
    "What could go wrong with new technology?",
    "Introduce technology risk after costs and drawbacks of adopting emerging tools.",
    "Starter",
    4,
    [
      "Businesses already weigh costs and drawbacks of introducing emerging technology: what they pay, and what can go wrong while people change how they work. Those are real, but they are not the only concern.",
      "Once the technology is in use, what might go wrong with it? A cloud ordering system can stop taking orders. Project files can be lost. A fitness app can share data the user did not expect. These are risks: possible problems that have not necessarily happened yet.",
      {
        title: "Risk is not the same as a bill",
        text: "A cost is something the business already pays or gives up. A risk is something that might happen and cause harm. The same project can have both: a subscription fee (cost) and a chance that the service goes offline on a busy day (risk)."
      }
    ],
    [
      mc(
        "week-13-starter",
        1,
        "A retailer has already paid for a cloud ordering system and trained staff. Why should the business still think about technology risks?",
        "Once the system is in use, problems such as outages, data loss or privacy issues could still harm the business or its customers",
        [
          "Paying for a system removes every chance that anything could go wrong later",
          "Risks only matter before purchase, never after the technology is running",
          "Only the sensor hardware inside the shop can create risk, never the software"
        ],
        1,
        "Correct. Costs of buying and training are separate from risks that can still appear while the technology is running, such as disruption, lost data, privacy harms or security attacks.",
        "Not quite. Paying and training do not remove later risks. Outages, lost files, privacy issues and security weaknesses can still harm the business after launch."
      ),
      mc(
        "week-13-starter",
        2,
        "A cafe pays £80 a month for a cloud ordering app. On Saturday the app stops working and customers cannot order. Which statement is right?",
        "The monthly fee is a cost. The Saturday outage is a risk that became a real problem and harmed sales that day",
        [
          "The monthly fee and the outage are both the same kind of thing: only costs",
          "The outage is only a drawback of training, because staff need a new course",
          "Neither the fee nor the outage matters, because the app is digital"
        ],
        0,
        "Correct. The fee is a known cost. The outage was a risk that materialised and stopped orders.",
        "Not quite. Paying every month is a cost. Losing the service on a busy day is a risk that turned into a problem. Training is not the issue in this example."
      )
    ]
  ),

  build(
    "week-13-risk-vs-problem",
    "Risk versus an actual problem",
    "Explain the difference between a possible risk and a problem that has already happened.",
    "Teaching",
    4,
    [
      "A risk is something that might go wrong. It has a chance of happening and, if it does, it would cause harm. An actual problem is when that harm has already started. Saying 'the tracking system might fail during a busy delivery day' is naming a risk. Saying 'the tracking system failed this morning and drivers cannot see their stops' is describing an actual problem.",
      "Businesses talk about risk so they can prepare before the harm arrives. They can reduce how likely the event is, reduce how badly it would hurt, or plan what to do if it happens. Waiting until the problem is already live means customers, patients or players are already affected.",
      {
        title: "Name the chance and the harm",
        text: "A clear risk statement says what might happen and why that would matter. Vague worry ('technology is scary') is not useful. 'Project files might be wiped with no backup, delaying the game release' is useful."
      }
    ],
    [
      mc(
        "week-13-risk-vs-problem",
        1,
        "Which statement describes a risk rather than an actual problem that has already happened?",
        "Pixel Forge Games' cloud store might lose a build overnight if there is no working backup",
        [
          "Pixel Forge Games lost yesterday's build and artists cannot open their scenes this morning",
          "The studio already paid last month's cloud invoice",
          "The studio chose a logo colour for the next trailer"
        ],
        2,
        "Correct. 'Might lose a build' is still a possibility. The other options are either an event that already happened, a cost already paid, or something unrelated.",
        "Not quite. A lost build this morning is already a problem. An invoice is a cost. A logo choice is not a technology risk. A risk is a possible future harm."
      ),
      mc(
        "week-13-risk-vs-problem",
        2,
        "Why should a logistics firm talk about risks before a new tracking app goes live?",
        "They can plan how to reduce the chance of failure, limit the harm, or recover quickly if tracking stops",
        [
          "Talking about risk deletes the need to pay for the app",
          "Risks only matter after every customer has already been affected",
          "Once the app is bought, nothing can go wrong with availability or data"
        ],
        0,
        "Correct. Naming risks early lets the business prepare. Buying the app does not remove the chance of failure.",
        "Not quite. Risk talk does not cancel the bill, and waiting until customers are already hit is too late. Technology can still fail after purchase."
      )
    ]
  ),

  build(
    "week-13-likelihood-impact",
    "Likelihood and impact",
    "Use simple likelihood and impact ideas to compare technology risks.",
    "Teaching",
    5,
    [
      "Likelihood means how probable it is that something will go wrong. Impact means how bad the result would be if it did. A rare event with mild impact may not need the same attention as a common event that stops the whole service, or a rare event that would seriously harm people.",
      "You do not need complex maths for this course. Ask two plain questions: how often might this happen, and how much would it hurt the business, its customers or its data if it did? A short outage on a quiet Tuesday is different from a long outage on a healthcare booking day, even if the technical fault looks similar.",
      {
        title: "Compare, do not panic",
        text: "High impact with any real chance of happening deserves a plan. Low impact and very unlikely still exists as a risk, but the business may accept it and move on. The point is to compare risks, not to treat every worry as equal."
      }
    ],
    [
      mc(
        "week-13-likelihood-impact",
        1,
        "A clinic's appointment system fails for two hours on a Monday morning. Which description of impact is strongest?",
        "Patients cannot book or change appointments, staff fall back to phones, and waiting lists grow that morning",
        [
          "There is no impact, because the system is digital",
          "The only impact is that the clinic logo looks slightly different",
          "Impact only matters if the same fault also happens in a video game studio"
        ],
        1,
        "Correct. Impact is about who is harmed and what work stops. Patients and staff feel that Monday outage directly.",
        "Not quite. A digital system can still stop care work. Logos and other industries do not measure this clinic's impact."
      ),
      mc(
        "week-13-likelihood-impact",
        2,
        "Which pair best matches the ideas of likelihood and impact?",
        "Likelihood is how probable the failure is. Impact is how serious the harm would be if it happened",
        [
          "Likelihood is the purchase price. Impact is the brand name of the supplier",
          "Likelihood and impact are both names for the monthly subscription",
          "Likelihood means the fault has already happened, and impact means it never can"
        ],
        3,
        "Correct. Keep the two ideas separate: chance of the event, and seriousness if it occurs.",
        "Not quite. Price and brand are not likelihood and impact. Likelihood is about chance, not about a fault that has already happened."
      ),
      short(
        "week-13-likelihood-impact-q3",
        "A fitness app might share a user's location with advertisers. In your own words, say whether this risk has low or high impact for the user, and why. Then say one reason the business should still take it seriously even if the chance seems small.",
        "Name the possible harm to the person, then say why a rare privacy failure can still matter for trust. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-13-cost-vs-risk",
    "Costs, drawbacks and risks",
    "Sort costs and drawbacks from risks so learners do not mix known trade-offs with possible later harms.",
    "Classification",
    5,
    [
      "Costs are what the business gives up to adopt a technology. Drawbacks are negative effects of introducing it, such as training disruption. Risks are possible harms once the technology is running, such as outages, lost data, privacy breaches and security attacks.",
      "The same project can include all three. Buying drones is a cost. Drivers resisting the change is a drawback of introduction. Drones being grounded by a control-system failure on a delivery morning is a risk to the service. Sorting them keeps your explanations clear.",
      {
        title: "Ask the right question",
        text: "Is this a bill or paid time we already face? That is a cost. Is this the messy side of changing how people work? That is a drawback. Is this something that might go wrong with the live system or its data? That is a risk."
      }
    ],
    [
      classify(
        "week-13-cost-vs-risk-q1",
        "Sort each example into a cost or drawback of introduction, or a risk once the technology is in use.",
        [
          { id: "costdrawback", label: "Cost or drawback of introduction" },
          { id: "risk", label: "Risk once the technology is in use" }
        ],
        [
          { id: "r1", text: "Paying for virtual reality headsets before a studio starts a new project", correctCategoryId: "costdrawback" },
          { id: "r2", text: "A cloud ordering service going offline on a busy Saturday", correctCategoryId: "risk" },
          { id: "r3", text: "Staff working more slowly in the first week while they learn a new till", correctCategoryId: "costdrawback" },
          { id: "r4", text: "Hackers stealing customer passwords from a fitness app", correctCategoryId: "risk" },
          { id: "r5", text: "A one-off course for nurses before a new booking screen goes live", correctCategoryId: "costdrawback" },
          { id: "r6", text: "A games studio losing project files with no usable backup", correctCategoryId: "risk" }
        ],
        {
          correct: "Well sorted. Purchases, learning dips and first courses belong with introduction. Outages, theft of passwords and lost files are risks once the system is live.",
          incorrect: "Not quite. Ask whether this is paid or disrupted during introduction, or whether it is a possible harm after the technology is already running. Headsets, slow first weeks and courses are introduction. Outages, stolen passwords and lost files are risks."
        }
      ),
      mc(
        "week-13-cost-vs-risk",
        2,
        "Why is it unhelpful to call every concern 'just another cost'?",
        "Some concerns are possible future harms to service, data or people, and they need a different kind of plan from a purchase invoice",
        [
          "Every concern is paid for on the same invoice, so the word risk is never needed",
          "Risks only apply to paper systems, never to cloud or mobile apps",
          "Once a drawback is named, no further harm can happen to customers"
        ],
        2,
        "Correct. Costs and risks need different responses. An invoice is planned spending. An outage or a privacy failure needs prevention and recovery thinking.",
        "Not quite. Not every concern is on the purchase invoice, and digital systems still carry risks. Naming a drawback does not protect customers from later failures."
      )
    ]
  ),

  // ---------------------------------------------------------------------------
  // 2. Service disruption and loss of availability (4)
  // ---------------------------------------------------------------------------
  build(
    "week-13-disruption-meaning",
    "Service disruption and availability",
    "Explain what it means when a digital service becomes unavailable.",
    "Teaching",
    4,
    [
      "Availability means the service is working when people need it. Loss of availability means customers, staff or patients cannot use the system. Service disruption is the wider effect: queues grow, deliveries stall, appointments cannot be booked, or a studio cannot open its tools.",
      "Emerging technologies often sit on networks and cloud platforms. If the cloud ordering stack fails, a shop that no longer takes paper orders can lose a whole lunchtime of sales. If a logistics tracking platform drops offline, drivers still have vans, but they may not know which stop is next.",
      {
        title: "Who is waiting?",
        text: "When you explain disruption, say who cannot do their job or get the service. 'The system is down' is thin. 'Patients cannot change appointments and the phone line is jammed' shows the impact."
      }
    ],
    [
      mc(
        "week-13-disruption-meaning",
        1,
        "Which example is a loss of availability?",
        "A retailer's cloud ordering site returns errors for three hours, so customers cannot place online orders",
        [
          "The retailer pays its monthly cloud bill on time",
          "Staff attend a planned training morning next month",
          "The marketing team chooses a new homepage colour"
        ],
        0,
        "Correct. Customers cannot use the ordering service while it returns errors. That is loss of availability.",
        "Not quite. Paying a bill, planning training or changing a colour are not outages. Availability is about whether people can use the service when they need it."
      ),
      mc(
        "week-13-disruption-meaning",
        2,
        "Why can a short outage still matter to a business?",
        "Sales, care or deliveries can miss a busy window, and customers may lose trust even if the system returns later",
        [
          "Any outage under a day has zero effect because digital services reset automatically",
          "Customers prefer to wait without information whenever a system fails",
          "Outages only matter if the business never paid for the technology"
        ],
        3,
        "Correct. Timing and trust matter. A lunchtime or Monday-morning failure can hurt even when the system recovers in the afternoon.",
        "Not quite. Short outages can still lose sales or delay care. Payment does not cancel the effect on people waiting."
      )
    ]
  ),

  build(
    "week-13-redundancy",
    "Redundancy in plain language",
    "Explain spare capacity and fallback options that keep a service available.",
    "Teaching",
    4,
    [
      "Redundancy means having a spare way to keep going if the main way fails. It is not 'useless extra' in this context. A second server, a second internet link, or a simple offline order sheet can be redundancy. The spare sits ready so a single failure does not stop the whole service.",
      "Redundancy has a cost, which you met in Week 12 thinking, but here the point is risk. A shop that relies on one cloud ordering channel with no backup till process takes a bigger availability risk than a shop that can still take orders by phone. Pixel Forge Games that stores builds in only one place takes a bigger risk than a studio with a second copy elsewhere.",
      {
        title: "Spare path, not spare junk",
        text: "Ask: if the main system fails, what still works? If the answer is 'nothing', there is little or no redundancy for that part of the service."
      }
    ],
    [
      mc(
        "week-13-redundancy",
        1,
        "Which example best shows redundancy for a parcel firm's tracking app?",
        "Drivers can still open a paper stop list or a second offline copy of the route if the live tracking site fails",
        [
          "The firm deletes every backup so there is only one live system",
          "The firm paints the vans a new colour and calls that a fallback",
          "The firm refuses to take any parcels on days when the weather is fine"
        ],
        1,
        "Correct. A second way to see the stops keeps deliveries moving when the live app fails. That is redundancy in plain language.",
        "Not quite. Removing backups increases risk. Paint and weather refusals are not fallbacks for a failed tracking app."
      ),
      mc(
        "week-13-redundancy",
        2,
        "Why does redundancy reduce the impact of an outage?",
        "Work can continue on the spare path while the main system is repaired, so fewer customers are left waiting",
        [
          "Redundancy makes failures impossible, so nobody ever needs a plan",
          "Spare systems delete the monthly software bill",
          "Impact rises when a second path exists, because more things can break at once"
        ],
        0,
        "Correct. Redundancy does not make faults impossible, but it limits how much harm a single fault causes.",
        "Not quite. Spare paths do not cancel bills or make faults impossible. They reduce impact by keeping some service running."
      )
    ]
  ),

  build(
    "week-13-availability-scenario",
    "Cloud ordering outage",
    "Apply availability risk to a retailer that depends on cloud ordering.",
    "Application",
    5,
    [
      "Harbour Homewares sells kitchen goods in two shops and online. Most online orders now go through a cloud ordering platform. On a bank-holiday weekend the platform fails for four hours. The website shows error messages. Shop staff still have tills, but many customers who usually order from home cannot get through.",
      "The business never printed a weekend paper order form and does not staff a large phone team. By the time the platform returns, some customers have ordered from a rival. Others post angry comments about the website. The fault was technical, but the risk was dependence on one channel without a workable spare.",
      {
        title: "Stay with availability",
        text: "Focus on who could not order and what that did to sales and trust. Detailed security attacks and privacy law come later in the week or in Week 14."
      }
    ],
    [
      mc(
        "week-13-availability-scenario",
        1,
        "What was the main availability risk Harbour Homewares accepted?",
        "Depending on one cloud ordering channel with no ready backup for a busy weekend",
        [
          "Paying the platform's monthly fee on time",
          "Training staff on how to greet customers in the shops",
          "Choosing a new typeface for the product labels"
        ],
        2,
        "Correct. The risk was single-channel dependence. The fee, greeting training and typeface are not the availability problem in this scenario.",
        "Not quite. The outage hurt because there was no spare way for home customers to order. Bills, greetings and fonts do not explain that."
      ),
      mc(
        "week-13-availability-scenario",
        2,
        "Which action would most clearly reduce the impact of a similar outage next time?",
        "Prepare a simple phone or in-shop order path for peak days, and tell customers how to use it if the site fails",
        [
          "Remove the tills from both shops so everyone must use the cloud site",
          "Stop selling online completely whenever the weather is warm",
          "Ignore customer comments so the outage looks less serious"
        ],
        0,
        "Correct. A spare order path is redundancy. It does not stop every fault, but it reduces how many sales are lost while the platform is down.",
        "Not quite. Removing tills or ignoring customers makes the impact worse. A planned fallback is the useful response."
      ),
      mc(
        "week-13-availability-scenario",
        3,
        "Why is 'the site came back after four hours' not enough on its own as a full explanation of impact?",
        "Sales and trust were already lost during those hours, so the business still felt the disruption",
        [
          "A four-hour outage never affects a retailer",
          "Impact only counts if the platform stays down for a year",
          "Once a site returns, every lost order is automatically restored"
        ],
        3,
        "Correct. Recovery ends the outage, but it does not erase the missed orders or the damage to confidence.",
        "Not quite. Busy-hour losses are real even when the system recovers. Orders do not all come back by themselves."
      )
    ]
  ),

  build(
    "week-13-classify-disruption",
    "Sorting availability problems",
    "Classify examples that do and do not show service disruption or loss of availability.",
    "Classification",
    5,
    [
      "Not every technology issue is an availability problem. A slow training week is a drawback of introduction. A higher subscription price is a cost. An availability problem is when people cannot use the live service when they need it, or when that failure disrupts the work around it.",
      "Use the scenarios you know: cloud ordering, logistics tracking, healthcare appointments and studio tools. Ask whether the service people rely on is usable right now.",
      {
        title: "Usable or not?",
        text: "If staff or customers cannot complete the task the system is meant to support, you are looking at availability or disruption."
      }
    ],
    [
      classify(
        "week-13-classify-disruption-q1",
        "Sort each example into loss of availability or disruption, or not an availability issue.",
        [
          { id: "availability", label: "Loss of availability or disruption" },
          { id: "other", label: "Not an availability issue" }
        ],
        [
          { id: "d1", text: "A logistics tracking site is offline, so drivers cannot see their next stops", correctCategoryId: "availability" },
          { id: "d2", text: "A clinic pays a higher monthly fee after adding more booking users", correctCategoryId: "other" },
          { id: "d3", text: "Healthcare appointments cannot be booked online for a morning because the system returns errors", correctCategoryId: "availability" },
          { id: "d4", text: "Pixel Forge Games' build server rejects every login for two hours before a milestone", correctCategoryId: "availability" },
          { id: "d5", text: "Staff attend a planned induction day before a new app launches", correctCategoryId: "other" },
          { id: "d6", text: "A fitness app's live workout stream fails during a peak evening class", correctCategoryId: "availability" }
        ],
        {
          correct: "Well sorted. Tracking, booking, build logins and live streams failing are availability problems. A higher fee and a planned induction are not.",
          incorrect: "Not quite. Ask whether people can use the live service. Offline tracking, failed booking, rejected studio logins and a failed live class are availability issues. Fees and planned induction are not."
        }
      ),
      mc(
        "week-13-classify-disruption",
        2,
        "A manager says every technology risk is 'just downtime'. Why is that too narrow?",
        "Risks also include data loss, privacy harms, security attacks and ownership problems, not only systems being offline",
        [
          "Downtime is the only risk that can ever affect a digital business",
          "Data and privacy issues are only costs, never risks",
          "Ownership questions disappear once a service is available again"
        ],
        1,
        "Correct. Availability is one important risk group, but data loss, privacy, security and ownership can harm a business even when systems are online.",
        "Not quite. Other risk types still matter when the service is online. Downtime is not the only kind of technology risk."
      )
    ]
  ),

  // ---------------------------------------------------------------------------
  // 3. Data loss and recovery (4)
  // ---------------------------------------------------------------------------
  build(
    "week-13-data-loss-meaning",
    "What data loss means",
    "Explain how businesses can lose digital information and why that harms them.",
    "Teaching",
    4,
    [
      "Data loss means information the business needs is gone, unreadable or cannot be found when it is required. Files can be deleted by mistake, storage can fail, a cloud folder can be wiped, or ransomware can lock the only copy. The impact depends on what was lost: customer orders, patient notes, game builds or delivery routes.",
      "Emerging technologies often create and store large amounts of data quickly. A games studio iterating on a virtual reality build, or a logistics firm logging every scan, can lose weeks of work if the only copy vanishes. Prevention and recovery are both part of managing this risk.",
      {
        title: "Gone, locked or unusable",
        text: "If nobody can open the information the business relies on, treat it as data loss for this unit, even when the disk still exists but the files are encrypted by attackers."
      }
    ],
    [
      mc(
        "week-13-data-loss-meaning",
        1,
        "Which example is data loss?",
        "A studio's only copy of a week's animation files is deleted from the shared drive and cannot be opened anywhere else",
        [
          "A designer exports a spare copy of the same files to a second drive that still opens",
          "The studio pays its cloud storage invoice",
          "An artist renames a folder for clarity and the files still open"
        ],
        2,
        "Correct. The only usable copy is gone. Spare copies, invoices and tidy renaming are not data loss.",
        "Not quite. If another working copy exists, or the files still open after a rename, the information has not been lost."
      ),
      mc(
        "week-13-data-loss-meaning",
        2,
        "Why can data loss stop work even when the building and the staff are fine?",
        "People cannot continue without the information the system held, so projects, deliveries or care tasks stall",
        [
          "Staff automatically remember every file that was stored digitally",
          "Data loss only affects the electricity bill",
          "Empty folders still contain the full history of every project"
        ],
        0,
        "Correct. Modern work depends on the records. Without them, capable people still cannot finish the job.",
        "Not quite. People do not hold whole project histories in memory, and empty folders do not restore the work."
      )
    ]
  ),

  build(
    "week-13-backups",
    "Backups versus prevention",
    "Explain backups as recovery tools, and why they are not the same as stopping loss in the first place.",
    "Teaching",
    5,
    [
      "Prevention means reducing the chance that data is lost: access controls, careful delete rights, stable storage, and not keeping a single copy in one place. A backup is a separate copy kept so the business can restore information after something goes wrong. Backups help recovery. They do not by themselves stop the original failure.",
      "A backup that is never tested, or that sits on the same failing disk as the live files, may not help. Pixel Forge Games might copy builds nightly to a second location. That reduces impact if the main store fails. It does not prevent someone deleting the live folder in error. Both prevention and recovery matter.",
      {
        title: "Two different jobs",
        text: "Prevention asks: how do we stop this happening? Backup asks: if it happens anyway, can we get the information back? A strong plan uses both."
      }
    ],
    [
      mc(
        "week-13-backups",
        1,
        "Which statement correctly separates prevention and backup?",
        "Limiting who can delete project files is prevention. Keeping a nightly copy in a second location is a backup for recovery",
        [
          "A backup prevents every mistake, so delete rights never matter",
          "Prevention and backup are identical words for the purchase price of storage",
          "Only paper files need backups; cloud systems restore themselves without copies"
        ],
        0,
        "Correct. Controls that reduce mistakes are prevention. Separate copies support recovery after a loss.",
        "Not quite. Backups do not remove the need for careful access. Cloud systems still need planned copies. Prevention and backup do different jobs."
      ),
      mc(
        "week-13-backups",
        2,
        "A logistics firm keeps its only tracking history on one live server and never copies it. What is the main weakness?",
        "If that server fails or the data is wiped, there may be no usable copy to restore from",
        [
          "Having one server always means the data can never be lost",
          "Backups are only needed when the firm uses paper maps",
          "A single live copy is the same as tested redundancy for data"
        ],
        3,
        "Correct. One live copy is a high data-loss risk. A backup would give something to restore.",
        "Not quite. A single live store can fail. Paper is not the only case that needs copies. One live copy is not a tested spare."
      ),
      short(
        "week-13-backups-q3",
        "Pixel Forge Games nearly lost a week's scenes when a shared folder was cleared. Explain one prevention step and one backup step the studio should use. Say how each one helps.",
        "Name a way to reduce the chance of loss, and a separate copy or restore habit. Explain each briefly. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-13-recovery",
    "Recovery after data loss",
    "Explain what recovery means and why restore time matters.",
    "Teaching",
    4,
    [
      "Recovery is the work of getting usable information back after a loss. It might mean restoring from a backup, rebuilding records from another system, or recreating files from staff copies. The business also needs to know how long recovery will take. A backup that needs three days to restore may still leave a clinic or a studio stuck.",
      "Good recovery thinking includes: which data matters most, how fresh the backup is, who is allowed to start a restore, and what staff should do while waiting. A logistics firm might deliver from a paper list for a morning while tracking history is restored. That is temporary continuity, not a full recovery of the digital record.",
      {
        title: "Fresh enough to be useful",
        text: "A month-old backup may not help if yesterday's orders or last night's build are the ones that matter. Ask how recent the copy is, not only whether a copy exists."
      }
    ],
    [
      mc(
        "week-13-recovery",
        1,
        "A clinic restores patient appointment lists from last night's backup after a morning failure. What does this show?",
        "Recovery from a recent backup, so booking can restart with yesterday's data while the live system is repaired",
        [
          "That backups prevent every future failure automatically",
          "That the clinic no longer needs any staff during a failure",
          "That recovery is identical to buying a new building"
        ],
        1,
        "Correct. Restoring from a recent copy is recovery. It gets work moving again; it does not make future faults impossible.",
        "Not quite. Recovery does not remove the need for people, and it is not a building purchase. It is bringing usable data back."
      ),
      mc(
        "week-13-recovery",
        2,
        "Why does restore time matter to Pixel Forge Games before a release milestone?",
        "If recovery takes days, artists and developers sit idle and the milestone can slip even when a backup eventually works",
        [
          "Restore time never matters if the backup folder has a clear name",
          "A slow restore always speeds the game up for players",
          "Milestones only slip when the studio refuses to use computers"
        ],
        2,
        "Correct. Waiting for data is lost production time. A working but slow restore can still harm the schedule.",
        "Not quite. Folder names do not shrink restore time, and slow recovery does not help players. Release dates feel the delay."
      )
    ]
  ),

  build(
    "week-13-data-loss-scenario",
    "Studio project files at risk",
    "Apply data-loss and recovery ideas to a games studio scenario.",
    "Application",
    5,
    [
      "Pixel Forge Games is finishing a virtual reality level. Overnight, a shared project folder is emptied by mistake. Artists arrive to missing scenes. The live cloud store shows an empty directory. A junior producer remembers that nightly copies are sent to a second region, but nobody has practised a restore for six months.",
      "The risk was not only the delete. It was also the untested recovery path. While technical staff try the restore, animators cannot work. The milestone is two days away. This is a data-loss and recovery problem, not a question about whether VR headsets were expensive to buy.",
      {
        title: "Files, time, trust",
        text: "Explain what was lost, whether a backup exists, and what waiting costs the studio. Leave headset purchase costs to Week 12 thinking."
      }
    ],
    [
      mc(
        "week-13-data-loss-scenario",
        1,
        "What is the clearest data-loss risk shown in this scenario?",
        "The live project folder was emptied and work stopped until a restore could be proven",
        [
          "The studio paid for VR headsets last quarter",
          "Artists preferred a different coffee brand in the kitchen",
          "The marketing team delayed a social media post about the trailer"
        ],
        0,
        "Correct. Missing project files stopped production. Headset bills and kitchen preferences are not the data-loss issue here.",
        "Not quite. The harm is lost scenes and idle artists. Purchases and unrelated office details do not explain that."
      ),
      mc(
        "week-13-data-loss-scenario",
        2,
        "Why is an untested nightly copy still a concern?",
        "The studio cannot be sure the restore will work quickly, or at all, when the live folder is already empty",
        [
          "Nightly copies always restore in under a minute without practice",
          "Testing a restore deletes the need for any backup",
          "Untested copies are only a problem for paper archives"
        ],
        3,
        "Correct. A backup that has not been practised is an uncertain recovery path. That uncertainty is part of the risk.",
        "Not quite. Practice matters for digital restores as well as paper. A copy on paper promises is not the same as a proven restore."
      ),
      mc(
        "week-13-data-loss-scenario",
        3,
        "Which next step best improves recovery for the next milestone?",
        "Run a practised restore from the second-region copy on a quiet day, and write who can start it under pressure",
        [
          "Delete the second-region copy so there is only one place to look",
          "Ban all backups because restores take time",
          "Ignore the empty folder and hope artists redraw everything from memory"
        ],
        1,
        "Correct. Practising the restore turns a hopeful copy into a usable recovery plan.",
        "Not quite. Removing copies or relying on memory raises the impact. Practice and clear roles reduce it."
      )
    ]
  ),

  // ---------------------------------------------------------------------------
  // 4. Privacy risks (4)
  // ---------------------------------------------------------------------------
  build(
    "week-13-privacy-meaning",
    "Understanding privacy risks",
    "Explain privacy as control over personal information in emerging technology.",
    "Teaching",
    4,
    [
      "Privacy is about people's personal information: who can see it, what it is used for, and whether that matches what people were told. Emerging technologies often collect more detail than older tools: location from a fitness app, voice from a smart speaker, or health notes in a booking system.",
      "A privacy risk is the chance that information is used, shared or shown in ways that harm the person or break their expectations. The harm can be embarrassment, unfair decisions, unwanted contact, or loss of trust. Detailed UK data-protection law is covered in a later week. Here the focus is recognising the risk in everyday technology use.",
      {
        title: "People, not only systems",
        text: "Ask whose information it is and how they would feel if it were shown to the wrong audience. That keeps privacy concrete."
      }
    ],
    [
      mc(
        "week-13-privacy-meaning",
        1,
        "Which example is mainly a privacy risk?",
        "A fitness app shares a user's live location with advertisers when the user thought it stayed on the phone",
        [
          "A warehouse robot needs a yearly service visit",
          "A studio pays for extra virtual reality licences",
          "A shop trains cashiers on a new till layout"
        ],
        2,
        "Correct. Unexpected sharing of personal location is a privacy concern. Servicing, licences and till training are other kinds of issue.",
        "Not quite. Hardware service, software seats and till training are not about personal information being misused."
      ),
      mc(
        "week-13-privacy-meaning",
        2,
        "Why can a healthcare appointment reminder create a privacy risk if it is worded carelessly?",
        "A message that reveals the clinic type or reason for the visit could be seen by someone else who picks up the phone",
        [
          "Reminders are never about personal information",
          "Privacy risks only exist for games studios, not clinics",
          "A reminder deletes the appointment from the clinic system"
        ],
        0,
        "Correct. Health-related details are sensitive. A visible reminder can expose them to the wrong person.",
        "Not quite. Clinic messages often carry personal detail. That risk is real outside the games industry too."
      )
    ]
  ),

  build(
    "week-13-privacy-vs-security",
    "Privacy versus security",
    "Distinguish privacy concerns from security concerns in plain language.",
    "Teaching",
    5,
    [
      "Privacy and security are related but not the same. Privacy asks whether personal information is being used and shared appropriately. Security asks whether information and systems are protected from unauthorised access, damage or theft. A business can have strong passwords and still use data in a way people find unfair. It can also mean well but leave data easy to steal.",
      "Example: a fitness company that sells location history to marketers without a clear user choice is mainly a privacy problem. The same company that leaves that location database open on the internet without login checks has a security failure that can also cause a privacy harm. Naming both keeps the explanation accurate.",
      {
        title: "Two questions",
        text: "Privacy: is this fair and expected use of personal information? Security: is the information and system protected from attackers and mistakes that expose it?"
      }
    ],
    [
      mc(
        "week-13-privacy-vs-security",
        1,
        "Which statement best separates privacy from security?",
        "Privacy is about appropriate use of personal information. Security is about protecting systems and data from unauthorised access or damage",
        [
          "Privacy and security are different words for the monthly cloud fee",
          "Security only covers paper shredding, never apps or cloud stores",
          "Privacy means the system is always online, which is availability"
        ],
        1,
        "Correct. Keep use-of-data (privacy) separate from protection-against-attack-or-exposure (security).",
        "Not quite. Fees and availability are different ideas. Security applies to digital systems as well as paper."
      ),
      mc(
        "week-13-privacy-vs-security",
        2,
        "A retailer encrypts customer emails but still emails those addresses to an unrelated toy seller. Which reading is best?",
        "Security controls may be in place, but there is still a privacy concern about how the addresses are shared",
        [
          "Encryption always makes every use of the data fair",
          "Sharing addresses is only a hardware maintenance issue",
          "If emails are encrypted at rest, privacy questions disappear forever"
        ],
        0,
        "Correct. Protecting data from thieves does not automatically make every sharing decision appropriate.",
        "Not quite. Encryption helps security. It does not, by itself, settle whether sharing personal details is fair."
      ),
      short(
        "week-13-privacy-vs-security-q3",
        "A fitness app stores heart-rate data. Hackers steal the database because the login page was weak. Explain how this involves both security and privacy for the users.",
        "Say what failed in protection, and what personal harm or exposure users now face. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-13-privacy-scenarios",
    "Privacy in everyday technologies",
    "Apply privacy risk thinking to fitness, retail and healthcare examples.",
    "Application",
    5,
    [
      "PulsePath is a fitness app that tracks runs, heart rate and sleep. Users get useful coaching, but the app also asks for contacts and precise location all day. Many people tap 'allow' to start quickly. Later they discover weekly emails that mention where they run and at what time.",
      "Similar patterns appear elsewhere. A retail loyalty app may build a detailed picture of shopping habits. A clinic reminder may show too much detail on a shared home screen. The technology can still be valuable. The privacy risk is how much is collected, how clearly people understand it, and who else can see it.",
      {
        title: "Notice the surprise",
        text: "If a reasonable user would be surprised by the sharing or the detail, you have a privacy risk worth explaining."
      }
    ],
    [
      mc(
        "week-13-privacy-scenarios",
        1,
        "What is the strongest privacy concern in the PulsePath example?",
        "Detailed location and routine information may be used or shown in ways runners did not expect when they tapped allow",
        [
          "The app uses a dark blue button on the home screen",
          "Runners need shoes that match the app icon",
          "The coaching tips sometimes suggest rest days"
        ],
        2,
        "Correct. Unexpected use of location and routine data is the privacy issue. Button colour, shoe style and rest tips are not.",
        "Not quite. Look at personal information and surprise. Design colours and coaching advice are not the privacy harm here."
      ),
      mc(
        "week-13-privacy-scenarios",
        2,
        "A clinic sends appointment texts that include the department name on a phone often left on a family table. What should staff consider?",
        "Whether the message reveals more personal detail than needed, and who else might read it",
        [
          "Whether the text uses the clinic's favourite emoji only",
          "Whether the clinic should stop all digital reminders forever without another channel",
          "Whether department names are a type of warehouse robot"
        ],
        0,
        "Correct. Minimising visible detail and thinking about who can see the screen are practical privacy steps.",
        "Not quite. Emojis and robots miss the point. The issue is sensitive detail on a screen other people can see."
      ),
      mc(
        "week-13-privacy-scenarios",
        3,
        "Why can useful technology still carry privacy risk?",
        "The same data that improves a service can harm people if it is collected, kept or shared beyond what they expected",
        [
          "Useful tools never store personal information",
          "Privacy risks only exist when a tool has no users",
          "If a tool helps someone train or shop, sharing their data needs no thought"
        ],
        3,
        "Correct. Benefit and risk can sit together. Usefulness does not remove the need to handle personal information carefully.",
        "Not quite. Helpful apps often store personal detail. That is exactly when privacy thinking matters."
      )
    ]
  ),

  build(
    "week-13-classify-privacy",
    "Sorting privacy and other risks",
    "Classify examples into privacy risks versus other technology risks.",
    "Classification",
    5,
    [
      "Privacy risks centre on personal information and unexpected or unfair use. Other risks this week include availability (service down), data loss (information gone), and security (attacks or weak protection). Sorting examples stops every worry being labelled the same way.",
      "You will see fitness apps, clinics, retailers and studios. Ask whether the main harm is about someone's personal details being exposed or misused.",
      {
        title: "Personal information first",
        text: "If the story is mainly 'people cannot use the system', think availability. If it is 'the files are gone', think data loss. If it is 'attackers broke in', think security. If it is 'personal details used or shown wrongly', think privacy."
      }
    ],
    [
      classify(
        "week-13-classify-privacy-q1",
        "Sort each example into a privacy risk or another technology risk.",
        [
          { id: "privacy", label: "Privacy risk" },
          { id: "other", label: "Other technology risk" }
        ],
        [
          { id: "p1", text: "A fitness app publishes a user's home address in a public challenge board by mistake", correctCategoryId: "privacy" },
          { id: "p2", text: "A cloud ordering site is unreachable for a Saturday lunch service", correctCategoryId: "other" },
          { id: "p3", text: "A clinic email about a mental-health appointment is sent to the wrong patient", correctCategoryId: "privacy" },
          { id: "p4", text: "Pixel Forge Games cannot open last night's build because the only copy was wiped", correctCategoryId: "other" },
          { id: "p5", text: "A retail loyalty app sells precise shopping times to a third party without a clear user choice", correctCategoryId: "privacy" },
          { id: "p6", text: "Hackers guess an admin password and lock a logistics dashboard", correctCategoryId: "other" }
        ],
        {
          correct: "Well sorted. Address leaks, wrong-patient emails and unexpected data sales are privacy. Outages, wiped builds and password attacks are other risks.",
          incorrect: "Not quite. Privacy is about personal information being exposed or misused. Outages, wiped files and attackers locking systems sit in other risk groups."
        }
      ),
      mc(
        "week-13-classify-privacy",
        2,
        "Why sort privacy separately from a wiped project folder?",
        "A wiped folder is mainly data loss for the business, while privacy centres on personal information and people's expectations",
        [
          "They are always the same risk with two labels",
          "Privacy only applies when a folder is wiped",
          "Data loss never matters to a studio"
        ],
        2,
        "Correct. Different harms need different explanations and different controls.",
        "Not quite. Losing business files and misusing personal details are not the same problem."
      )
    ]
  ),

  // ---------------------------------------------------------------------------
  // 5. Security risks (4)
  // ---------------------------------------------------------------------------
  build(
    "week-13-security-meaning",
    "Understanding security risks",
    "Explain security risks as threats to systems, accounts and protected data.",
    "Teaching",
    4,
    [
      "Security risks are chances that someone or something will gain access they should not have, damage a system, steal data, or lock it for ransom. Emerging technologies expand the attack surface: more devices, more cloud logins, more apps on phones, and more suppliers connected to the business.",
      "Attackers may use stolen passwords, malicious software, fake login pages, or open services that were never meant to face the internet. Staff mistakes matter too: a reused password or a lost unlocked tablet can open the door. The impact ranges from stolen customer lists to halted warehouse robots.",
      {
        title: "Protect, detect, respond",
        text: "Security thinking asks how access is protected, how unusual activity would be noticed, and what the business would do after an incident. You do not need specialist jargon to name those ideas plainly."
      }
    ],
    [
      mc(
        "week-13-security-meaning",
        1,
        "Which example is mainly a security risk?",
        "Attackers use a stolen admin password to download a retailer's customer list from the cloud",
        [
          "The retailer pays a higher training invoice this month",
          "Customers prefer a quieter colour on the app home screen",
          "A manager books a room for a planning meeting"
        ],
        2,
        "Correct. Unauthorised access and theft of customer data is a security incident. Training bills, colours and room bookings are not.",
        "Not quite. Look for unauthorised access or damage. Ordinary costs and design choices are different issues."
      ),
      mc(
        "week-13-security-meaning",
        2,
        "Why do more connected devices increase security risk for a logistics firm?",
        "Each scanner, tablet or tracking link is another place credentials or data might be stolen or misused if poorly protected",
        [
          "Connected devices remove every password from the business",
          "Security risk falls automatically whenever a device uses batteries",
          "Attackers only target businesses that refuse all digital tools"
        ],
        0,
        "Correct. More entry points mean more protection work. Batteries and avoiding technology do not explain the risk pattern.",
        "Not quite. Connectivity does not erase passwords, and attackers do not only hit paper-only firms."
      )
    ]
  ),

  build(
    "week-13-security-threats",
    "Common security threats",
    "Recognise password theft, malware and social engineering in business settings.",
    "Teaching",
    5,
    [
      "Common threats include guessing or stealing passwords, tricking people into handing over access (social engineering), and installing malicious software that steals or locks data. Multi-factor authentication (MFA) means signing in with more than a password, such as a password plus a code from a phone. MFA makes a stolen password alone less useful to an attacker.",
      "Phishing messages may look like a cloud provider or a studio tools vendor. A busy employee at Pixel Forge Games or Harbour Homewares might click before checking. Malware can arrive through email attachments or infected USB drives. You do not need to name every attack family. You do need to spot that people and weak access controls are part of the risk.",
      {
        title: "People are part of the system",
        text: "A strong technical control can still fail if someone is rushed into sharing a code. Training and clear reporting routes belong with the technology controls."
      }
    ],
    [
      mc(
        "week-13-security-threats",
        1,
        "What does multi-factor authentication (MFA) add?",
        "An extra proof of identity beyond the password, so a stolen password alone is less likely to open the account",
        [
          "A second monthly invoice that replaces all passwords forever",
          "A guarantee that malware can never be emailed to staff",
          "A way to publish every password on the public website safely"
        ],
        1,
        "Correct. MFA adds another check, such as a phone code. It strengthens sign-in; it does not make every other threat impossible.",
        "Not quite. MFA is an extra sign-in factor, not a new bill that ends passwords, and not permission to publish secrets."
      ),
      mc(
        "week-13-security-threats",
        2,
        "A staff member receives an email that looks like their cloud host and asks them to 'confirm' their password on a link. What is the main risk?",
        "They might hand their real password to attackers, who could then access business systems",
        [
          "The email always improves security by sharing passwords widely",
          "Confirming a password on a surprise link is required every morning by every platform",
          "Cloud hosts never need protected accounts, so the message is harmless"
        ],
        0,
        "Correct. That pattern is a social-engineering risk. Surprise links that ask for passwords should be treated with suspicion.",
        "Not quite. Sharing passwords on unexpected links is dangerous. Cloud accounts still need protection."
      ),
      mc(
        "week-13-security-threats",
        3,
        "Why is a reused password across a fitness admin panel and a personal email a security risk?",
        "If one account is stolen, attackers may try the same password on the other and gain wider access",
        [
          "Reused passwords make encryption unnecessary in every system",
          "Attackers cannot try known passwords on a second site",
          "Personal email accounts never contain useful clues for business logins"
        ],
        3,
        "Correct. Password reuse spreads the damage after a single leak.",
        "Not quite. Attackers often try leaked passwords elsewhere. Reuse increases that risk; it does not remove the need for protection."
      )
    ]
  ),

  build(
    "week-13-security-controls",
    "Practical security controls",
    "Explain simple controls that reduce security risk without deep technical jargon.",
    "Teaching",
    4,
    [
      "Controls are actions that reduce risk. Examples include unique passwords, multi-factor authentication (MFA), limiting admin rights, keeping software updated, encrypting sensitive stores, and teaching staff how to spot suspicious messages. Controls can be technical or organisational.",
      "No single control removes every threat. MFA helps against stolen passwords. Updates help against known software weaknesses. Least privilege means people only get the access their job needs, so one compromised account does less damage. For this course, name the control and the risk it reduces in plain English.",
      {
        title: "Match control to risk",
        text: "If the worry is stolen passwords, talk about MFA and unique passwords. If the worry is malware on old software, talk about updates. Matching keeps answers specific."
      }
    ],
    [
      mc(
        "week-13-security-controls",
        1,
        "Which control best reduces the risk from a stolen password on a clinic booking admin account?",
        "Turn on multi-factor authentication (MFA) and stop password reuse on that account",
        [
          "Publish the password in the staff kitchen so nobody forgets it",
          "Remove all backups of appointment data",
          "Disable every update so the screens never change"
        ],
        2,
        "Correct. MFA and unique passwords make a stolen password less powerful. Sharing passwords or removing backups makes things worse.",
        "Not quite. Shared passwords, missing backups and frozen outdated software increase risk rather than reduce it."
      ),
      mc(
        "week-13-security-controls",
        2,
        "What does limiting admin rights achieve?",
        "Fewer people can change whole systems or export large data sets, so one compromised account does less harm",
        [
          "Every staff member should have full admin rights for convenience",
          "Admin rights remove the need for any passwords",
          "Limiting rights makes phishing emails impossible to send"
        ],
        0,
        "Correct. Least privilege shrinks the blast radius. It does not stop every phishing email, and it does not replace passwords.",
        "Not quite. Wide admin access increases impact. Privileges do not erase phishing or the need for sign-in checks."
      )
    ]
  ),

  build(
    "week-13-security-scenario",
    "Security in a logistics dashboard",
    "Apply security risk thinking to a parcel tracking platform.",
    "Application",
    5,
    [
      "Northline Deliveries uses a cloud logistics dashboard for routes, customer addresses and live van locations. Several supervisors share one admin login written on a whiteboard. A phishing email tricks one supervisor into typing that password on a fake page. The next morning, some customer address lists have been downloaded and a ransom note appears on the dashboard login screen.",
      "The business now faces a security incident with privacy consequences for customers, and possible disruption while systems are locked. The shared password and lack of multi-factor authentication (MFA) made the attack easier. Recovery will include securing accounts, checking what was taken, and being honest with affected customers where needed.",
      {
        title: "Security first in this activity",
        text: "Explain how access was gained and what that means for data and service. You do not need a full legal essay here."
      }
    ],
    [
      mc(
        "week-13-security-scenario",
        1,
        "Which weakness most clearly helped the attackers?",
        "A shared admin password without multi-factor authentication (MFA), written where many people could see it",
        [
          "Using vans that need fuel",
          "Printing a polite greeting on the parcel tape",
          "Training drivers on safe lifting last year"
        ],
        1,
        "Correct. Shared, visible passwords without MFA are a direct security weakness. Fuel, tape and lifting training are not the issue here.",
        "Not quite. The attack path ran through weak account protection, not through ordinary depot operations."
      ),
      mc(
        "week-13-security-scenario",
        2,
        "Why does this security incident also create a privacy concern?",
        "Customer addresses may have been taken and could be misused, which affects people's personal information",
        [
          "Privacy concerns only apply when no data is involved",
          "Address lists are never personal information",
          "Ransom notes automatically protect customer privacy"
        ],
        0,
        "Correct. Stolen customer details link security failure to privacy harm.",
        "Not quite. Addresses are personal information. A ransom note does not protect the people whose data was taken."
      ),
      mc(
        "week-13-security-scenario",
        3,
        "Which immediate control change is the most sensible after accounts are recovered?",
        "Give each supervisor a unique account with MFA, and stop sharing passwords on the whiteboard",
        [
          "Write a longer shared password on a larger whiteboard",
          "Disable all route planning so attackers have nothing to steal",
          "Assume phishing will never happen again, so training can stop"
        ],
        3,
        "Correct. Unique accounts plus MFA cut the chance of one stolen secret opening everything.",
        "Not quite. Bigger shared secrets and stopping the service are poor answers. Staff still need phishing awareness."
      )
    ]
  ),

  // ---------------------------------------------------------------------------
  // 6. Data ownership and business scenarios (4)
  // ---------------------------------------------------------------------------
  build(
    "week-13-data-ownership",
    "Who owns the data?",
    "Explain data ownership questions when businesses use cloud and platform tools.",
    "Teaching",
    5,
    [
      "Data ownership asks who controls information, who may use it, and what happens when a contract ends. Emerging technologies often store business or customer data on a supplier's platform. The business may assume it 'owns' the files, while the contract gives the supplier wide rights to use anonymised analytics, or makes export slow and incomplete.",
      "Ownership confusion is a risk. A fitness company might find it hard to take user histories to a new app. A retailer might discover order archives are stuck in a format only one vendor supports. Pixel Forge Games might keep builds in a cloud host that charges heavily to download years of assets. Clear contracts and export tests reduce the surprise.",
      {
        title: "Control, use, exit",
        text: "Ask three plain questions: who can decide what happens to the data, who else may use it, and how the business can leave with a usable copy."
      }
    ],
    [
      mc(
        "week-13-data-ownership",
        1,
        "Which situation best shows a data-ownership risk?",
        "A retailer wants to move order history to a new platform but cannot export complete records in a usable format",
        [
          "A retailer buys new shelves for a shop aisle",
          "A designer chooses a font for a poster",
          "A driver refuels a van before the morning route"
        ],
        2,
        "Correct. Stuck or incomplete exports raise ownership and control questions. Shelves, fonts and fuel are unrelated.",
        "Not quite. Ownership risk here is about control of digital records when changing supplier, not about ordinary shop or van tasks."
      ),
      mc(
        "week-13-data-ownership",
        2,
        "Why should a business read how a cloud tool may use its data?",
        "The supplier might claim rights to analyse or share some information in ways the business did not expect",
        [
          "Cloud tools never process any business information",
          "Contracts never mention data, so reading them wastes time",
          "Ownership questions only appear for paper filing cabinets"
        ],
        0,
        "Correct. Platform terms can widen how data is used. Checking before dependence grows is part of managing the risk.",
        "Not quite. Cloud tools process data by design, and contracts often define those rights. The issue is not limited to paper."
      ),
      short(
        "week-13-data-ownership-q3",
        "PulsePath's cloud host stores all run histories. Explain one ownership risk if PulsePath later wants to change supplier, and one step that would reduce that risk.",
        "Mention export or control of the histories, then a practical step such as testing exports or clarifying contract rights. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-13-vendor-lockin",
    "Vendor lock-in simply",
    "Explain vendor lock-in as difficulty leaving a supplier without high cost or disruption.",
    "Teaching",
    4,
    [
      "Vendor lock-in means the business depends so heavily on one supplier that leaving would be painful. The pain can be money, time, lost data, retraining, or rebuilding integrations. Emerging cloud and platform tools often create lock-in through proprietary formats, long contracts, or features that do not exist elsewhere in the same way.",
      "Lock-in is not always a mistake. A specialist tool can be worth it. The risk is discovering the trap only when the price rises, the service worsens, or the supplier fails. A logistics firm whose entire tracking history sits in one dashboard with no clean export is locked in more tightly than a firm that regularly tests moving a sample of data elsewhere.",
      {
        title: "Can we leave on a bad day?",
        text: "If prices doubled tomorrow, could the business move without freezing operations? If the honest answer is no, lock-in risk is high."
      }
    ],
    [
      mc(
        "week-13-vendor-lockin",
        1,
        "Which example best shows vendor lock-in?",
        "A studio's project tools only save in a format one cloud vendor can open, and a full export would take weeks",
        [
          "A studio buys coffee from two local cafes",
          "A studio prints posters with a printer that many shops can replace",
          "A studio keeps spare HDMI cables in a drawer"
        ],
        1,
        "Correct. Hard-to-replace formats and slow export trap the studio with that vendor. Everyday replaceable supplies are not lock-in.",
        "Not quite. Lock-in is about costly dependence on one digital supplier, not about coffee or ordinary cables."
      ),
      mc(
        "week-13-vendor-lockin",
        2,
        "How does testing exports reduce lock-in risk?",
        "The business learns whether it can take a usable copy of its data to another system before a crisis forces the move",
        [
          "Export tests delete the need for any contracts",
          "Successful exports make the current vendor unable to send invoices",
          "Testing exports always doubles the monthly fee automatically"
        ],
        0,
        "Correct. Practising exit keeps ownership real. It does not cancel bills by magic, but it reduces surprise dependence.",
        "Not quite. Export practice is about usable exit paths, not about wiping contracts or fees."
      )
    ]
  ),

  build(
    "week-13-scenario-mixed",
    "Risks across different businesses",
    "Apply risk ideas across retail, logistics, fitness and Pixel Forge Games.",
    "Application",
    6,
    [
      "Different businesses feel risks differently. Harbour Homewares fears a cloud ordering outage on peak days. Northline Deliveries fears tracking downtime and stolen address lists. PulsePath fears privacy surprises and lock-in around health and location histories. Pixel Forge Games fears lost builds and locked toolchains before a release.",
      "The labels stay the same: availability, data loss, privacy, security and ownership. The stories change. Strong answers name the risk type, say why that business faces it, and say what harm would look like for customers, patients, runners or players.",
      {
        title: "Use more than one company",
        text: "Avoid answering every question with the same studio. Match the risk to the scenario in front of you."
      }
    ],
    [
      mc(
        "week-13-scenario-mixed",
        1,
        "Northline's live tracking fails during the evening peak, while vans are still on the road. Which risk type fits best?",
        "Loss of availability, because drivers cannot use the tracking service when they need it",
        [
          "A hardware purchase cost for new shelves",
          "A privacy surprise about a fitness sleep score",
          "Vendor lock-in for a games engine format"
        ],
        2,
        "Correct. The live service is unusable during the peak. That is availability. The other options belong to different scenarios.",
        "Not quite. Match the evening tracking failure to availability, not to shelves, sleep scores or game engines."
      ),
      mc(
        "week-13-scenario-mixed",
        2,
        "PulsePath users learn their precise run routes were sold to a marketing firm without a clear choice. Which risk type fits best?",
        "A privacy risk, because personal location routines were used in a way people did not expect",
        [
          "Only a training drawback from Week 12, with no personal information involved",
          "Only a headset maintenance cost",
          "Only an electricity bill for the office lights"
        ],
        0,
        "Correct. Unexpected use of personal location data is privacy. Training, headsets and lights miss the point.",
        "Not quite. Route histories are personal information. This is not a Week 12 training drawback or a facilities bill."
      ),
      mc(
        "week-13-scenario-mixed",
        3,
        "Pixel Forge Games cannot leave its cloud build host without losing months of assets. Which risk type fits best?",
        "Data ownership and vendor lock-in, because the studio cannot take a usable copy of its work to another supplier easily",
        [
          "A short shop-floor greeting script for retail staff",
          "A lower likelihood that vans need fuel",
          "A guarantee that privacy risks no longer exist"
        ],
        3,
        "Correct. Painful exit and stuck assets are ownership and lock-in. Greetings, fuel and privacy guarantees do not describe this studio problem.",
        "Not quite. The studio's problem is control of its digital assets when leaving a supplier."
      )
    ]
  ),

  build(
    "week-13-classify-risks",
    "Classifying technology risks",
    "Sort mixed examples into availability, data loss, privacy, security and ownership.",
    "Classification",
    6,
    [
      "This activity pulls the week together. Availability is about the service being usable. Data loss is about information gone or unusable. Privacy is about personal information used or shown wrongly. Security is about unauthorised access, attack or damage. Ownership and lock-in are about control and the ability to leave with usable data.",
      "Some events touch more than one group. Choose the best primary label for each short example. Later, your reflection can mention linked harms, such as a security breach that also damages privacy.",
      {
        title: "Pick the primary harm",
        text: "If two labels seem possible, choose the one that best matches the main sentence. A ransom attack that also exposes data is still primarily security in this sort, unless the sentence focuses on personal misuse."
      }
    ],
    [
      classify(
        "week-13-classify-risks-q1",
        "Sort each example into the best primary risk type.",
        [
          { id: "availability", label: "Availability / disruption" },
          { id: "dataloss", label: "Data loss" },
          { id: "privacy", label: "Privacy" },
          { id: "security", label: "Security" },
          { id: "ownership", label: "Ownership / lock-in" }
        ],
        [
          { id: "k1", text: "A healthcare booking site shows errors all morning so patients cannot book", correctCategoryId: "availability" },
          { id: "k2", text: "A studio's only recent build is wiped and no tested backup opens", correctCategoryId: "dataloss" },
          { id: "k3", text: "A fitness app shows a user's home location on a public leaderboard", correctCategoryId: "privacy" },
          { id: "k4", text: "Attackers steal an admin password and download customer address lists", correctCategoryId: "security" },
          { id: "k5", text: "A retailer cannot export order history when trying to change cloud supplier", correctCategoryId: "ownership" },
          { id: "k6", text: "A logistics dashboard is locked by ransomware after a phishing click", correctCategoryId: "security" }
        ],
        {
          correct: "Well sorted. Booking errors are availability. A wiped build is data loss. A public home location is privacy. Password theft and ransomware are security. A blocked export is ownership.",
          incorrect: "Not quite. Match the main harm: cannot use the service (availability), information gone (data loss), personal details exposed wrongly (privacy), attack or unauthorised access (security), cannot leave with usable data (ownership)."
        }
      ),
      mc(
        "week-13-classify-risks",
        2,
        "Why can one incident be both a security problem and a privacy problem?",
        "An attack can expose personal information, so weak protection and unfair or harmful exposure appear together",
        [
          "Security and privacy are identical words for the same invoice",
          "An attack never involves personal information",
          "Privacy problems stop existing when a password is stolen"
        ],
        1,
        "Correct. Stolen personal data links the two. Naming both can make the explanation stronger.",
        "Not quite. Attacks often involve personal data. That is why privacy and security can appear in the same incident."
      )
    ]
  ),

  // ---------------------------------------------------------------------------
  // 7. Reflection (1)
  // ---------------------------------------------------------------------------
  activity(
    "week-13-reflection",
    "Consolidation and reflection",
    "Explain technology risks for a business using emerging digital tools, including impact and a sensible response.",
    "Reflection",
    [
      heading("week-13-reflection-h", "Consolidation and reflection"),
      para(
        "week-13-reflection-p1",
        "This is formative practice. It is not official assignment evidence, and there is no model answer to copy. You are pulling the week together: availability, data loss, privacy, security, and data ownership or lock-in."
      ),
      para(
        "week-13-reflection-p2",
        "Choose a business and one emerging technology it uses or might use. You may use Harbour Homewares, Northline Deliveries, PulsePath, Meadowbank Hospital or Pixel Forge Games, or another business you know. Explain risks. Do not stop at a list of scary words."
      ),
      callout(
        "week-13-reflection-c1",
        "What to include",
        "Name at least two different risk types. For each one, say what might go wrong, why it matters to that business, and one practical step that would reduce likelihood or impact. Mention people as well as systems where it fits. Leave detailed UK data-protection law for a later week."
      ),
      reflection(
        "week-13-reflection-q",
        "Choose a business and one emerging technology. Explain two different risks of using it. For each risk, say what might go wrong, the impact on the business or its customers, and one practical step that would reduce the risk or help recovery.",
        500,
        "Sentence starters: The business I chose is... The technology is... The first risk is... It might go wrong because... The impact would be... One practical step is... The second risk is... It might go wrong because... The impact would be... One practical step is... Write at least 500 characters. Paste is disabled."
      )
    ],
    8
  )
];

const activityIds = week13Activities.map((item) => item.id);

if (activityIds.length !== 25 || new Set(activityIds).size !== 25) {
  console.error(`Expected 25 unique week-13 activities, found ${activityIds.length}.`);
  process.exit(1);
}
if (!activityIds.every((id) => id.startsWith("week-13-"))) {
  console.error("All week-13 activity IDs must start with week-13-.");
  process.exit(1);
}

function learnerStrings(value, found = []) {
  if (typeof value === "string") found.push(value);
  else if (Array.isArray(value)) value.forEach((item) => learnerStrings(item, found));
  else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (key === "relationships" || key === "learningOutcomes") continue;
      learnerStrings(item, found);
    }
  }
  return found;
}

const studentText = learnerStrings(week13Activities).join("\n");
const forbidden = [
  ["em dash", /\u2014/],
  ["en dash", /\u2013/],
  ["AC code", /AC\s*\d/i],
  ["learning outcome code", /\bLO\s*\d/i],
  ["Oakfield", /Oakfield/i],
  ["assignment-ready claim", /model answer to copy:/i],
  ["GDPR deep dive cue", /\bGDPR\b/i],
  ["curriculum-awareness question", /\b(main focus of (this )?week|focus of this week|what (will )?you learn (in|this)|which (assessment|learning)|assessment criterion|which week (numbers|did)|covered last week)\b/i]
];
for (const [label, pattern] of forbidden) {
  if (pattern.test(studentText)) {
    console.error(`Learner copy contains forbidden pattern: ${label}`);
    process.exit(1);
  }
}

const blockIds = [];
const positions = [];
for (const act of week13Activities) {
  for (const b of act.blocks) {
    blockIds.push(b.id);
    if (b.type === "single-choice") {
      const options = b.content.options || [];
      if (options.length !== 4) {
        console.error(`${b.id} should have 4 options, found ${options.length}`);
        process.exit(1);
      }
      if (!options.some((option) => option.id === b.content.correctOptionId)) {
        console.error(`${b.id} correct option is missing`);
        process.exit(1);
      }
      positions.push(b.content.correctOptionId);
      if (b.content.feedback.correct === b.content.feedback.incorrect) {
        console.error(`${b.id} repeats the same feedback for correct and incorrect`);
        process.exit(1);
      }
    }
  }
}
if (new Set(blockIds).size !== blockIds.length) {
  console.error("Duplicate block ids in week 13.");
  process.exit(1);
}
for (const letter of ["a", "b", "c", "d"]) {
  if (!positions.includes(letter)) {
    console.error(`Correct answers never use option ${letter}.`);
    process.exit(1);
  }
}

const activitiesPath = path.join(ROOT, "activities.json");
const existing = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const preservedIds = existing.filter((item) => !String(item.id || "").startsWith("week-13-")).map((item) => item.id);
const withoutWeek13 = existing.filter((item) => !String(item.id || "").startsWith("week-13-"));
if (preservedIds.length !== withoutWeek13.length) {
  console.error("Refusing to rewrite existing activities.");
  process.exit(1);
}
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek13, ...week13Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-13-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-13-session",
    "0.1.0",
    {
      title: "Week 13 session",
      kind: "session",
      summary:
        "One 1.5-hour session on risks of emerging technologies, including service disruption, data loss, privacy, security and data ownership.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-13", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-13");
weeks.push(
  envelope(
    "lp.content.week",
    "week-13",
    "0.1.0",
    {
      teachingWeek: 13,
      title: "Risks of Emerging Technologies",
      status: "planned",
      professionalPractice: "Explain risks of emerging technologies for organisations",
      route: "week-13/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-13-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-13")) curriculum.relationships.weeks.push("week-13");
curriculum.relationships.weeks = [...new Set(curriculum.relationships.weeks)].sort((a, b) => {
  const na = Number(String(a).replace(/^week-/, "")) || 0;
  const nb = Number(String(b).replace(/^week-/, "")) || 0;
  return na - nb;
});
fs.writeFileSync(curriculumPath, `${JSON.stringify(curriculum, null, 2)}\n`);

const pkg = content.loadPackageSync(ROOT, {
  readText: (filePath) => fs.readFileSync(filePath, "utf8"),
  joinPath: (...parts) => path.join(...parts),
  fileExists: (filePath) => fs.existsSync(filePath)
});
const validation = content.validatePackage(pkg);
if (!validation.valid) {
  console.error(content.formatIssues(validation.issues));
  process.exit(1);
}
pkg.version = "0.3.51";
fs.writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`);

const typeCounts = {};
let questionBlocks = 0;
let classificationItems = 0;
for (const act of week13Activities) {
  for (const b of act.blocks) {
    if (["single-choice", "classification", "short-response", "reflection"].includes(b.type)) {
      typeCounts[b.type] = (typeCounts[b.type] || 0) + 1;
      questionBlocks += 1;
      if (b.type === "classification") classificationItems += (b.content.items || []).length;
    }
  }
}

const written = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const writtenIds = written.map((item) => item.id);
const missing = preservedIds.filter((id) => !writtenIds.includes(id));
if (missing.length) {
  console.error(`Existing activities missing after write: ${missing.join(", ")}`);
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      activities: activityIds.length,
      preservedActivities: preservedIds.length,
      totalActivities: written.length,
      questionBlocks,
      classificationItems,
      progressUnits: questionBlocks - (typeCounts.classification || 0) + classificationItems,
      types: typeCounts,
      correctOptionPositions: positions.reduce((acc, letter) => {
        acc[letter] = (acc[letter] || 0) + 1;
        return acc;
      }, {}),
      ids: activityIds
    },
    null,
    2
  )
);
