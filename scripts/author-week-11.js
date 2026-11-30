#!/usr/bin/env node
"use strict";

/**
 * Author Week 11: Benefits of emerging technologies and how to measure them.
 * Regenerates week-11 activities, session, week row and package.json.
 * Only week-11-* activities and the week-11 session/week rows are replaced;
 * content for other weeks (for example weeks 9 and 10) is preserved.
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

/* ---------- Small local helpers built on the pattern above ---------- */

// Single-choice question with the correct answer placed at position `pos` (0 to 3).
function mc(slug, n, prompt, correctText, wrong, pos, ok, bad) {
  const options = wrong.slice();
  options.splice(pos, 0, correctText);
  return sc(`${slug}-q${n}`, prompt, options, String.fromCharCode(97 + pos), ok, bad);
}

// Builds a standard activity: heading, paragraphs/callouts, then question blocks.
function build(slug, title, summary, type, minutes, intro, questions) {
  const blocks = [heading(`${slug}-h`, title)];
  let p = 0;
  for (const part of intro) {
    if (typeof part === "string") {
      p += 1;
      blocks.push(para(`${slug}-p${p}`, part));
    } else {
      blocks.push(callout(`${slug}-c`, part.title, part.text));
    }
  }
  return activity(slug, title, summary, type, [...blocks, ...questions], minutes);
}

const week11Activities = [
  /* ---------------- Starter ---------------- */
  build(
    "week-11-starter",
    "Welcome to Week 11",
    "Introduce benefits of emerging technologies for organisations and how to measure them after adoption.",
    "Starter",
    5,
    [
      "This week you explain the benefits of emerging technologies for organisations. A benefit is the improvement an organisation gets after it has adopted a technology.",
      "Think of the last three weeks as a chain. In Week 9 you looked at the objective an organisation wants to reach. In Week 10 you looked at the reason for investing. This week asks: what actually improved, and how could the organisation measure it?",
      {
        title: "Benefit, not decision",
        text: "Week 10 asked why an organisation would spend money on a technology. Week 11 asks what the organisation gains afterwards and how it can show that gain with simple figures."
      },
      "Benefits are usually grouped into four areas: operations, sales, productivity and cost savings, plus brand image. You will meet technologies such as Artificial Intelligence (AI), the Internet of Things (IoT), Augmented Reality (AR), robotics and cloud computing."
    ],
    [
      mc(
        "week-11-starter",
        1,
        "Which question is the main focus of Week 11?",
        "What improved after the organisation adopted the technology, and how can that be measured?",
        [
          "Which supplier should the organisation pay for the technology?",
          "How does the technology work inside the device?",
          "What problem did the organisation notice before it started?"
        ],
        0,
        "Correct. Week 11 is about the outcome after adoption and how to measure it.",
        "Not quite. Choosing suppliers and finding the problem belong to earlier weeks. This week looks at benefits and measurement."
      ),
      mc(
        "week-11-starter",
        2,
        "Which order matches the Week 9 to Week 11 chain?",
        "Objective, then reason for investment, then benefits and measurement",
        [
          "Benefits and measurement, then objective, then reason for investment",
          "Reason for investment, then benefits, then objective",
          "Measurement only, with no objective or reason"
        ],
        1,
        "Correct. An organisation sets an objective, decides to invest, then checks the benefits.",
        "Not quite. The chain moves from objective (Week 9) to investment reason (Week 10) to benefits and measurement (Week 11)."
      )
    ]
  ),

  /* ---------------- Operations ---------------- */
  build(
    "week-11-ops-delays",
    "Reducing delays",
    "Explain how emerging technologies can reduce delays and what that benefit looks like.",
    "Teaching",
    5,
    [
      "A delay is extra waiting time: customers waiting for an answer, parcels waiting to be sent, or staff waiting for information. Reducing delays is an operational benefit because work moves faster.",
      "Example: Harbour View Stores often sold items online that were already sold in the shop, because stock was counted by hand once a day. After adopting a cloud stock system with Internet of Things (IoT) shelf scanners, stock updates within minutes, so fewer orders are cancelled and customers hear sooner whether an item is available."
    ],
    [
      mc(
        "week-11-ops-delays",
        1,
        "Which statement describes a benefit of reduced delays at Harbour View Stores?",
        "Customers are told sooner whether an item is in stock, so fewer orders are cancelled",
        [
          "The shop buys more scanners than it needs",
          "Staff decide to count stock by hand once a day",
          "The organisation chooses a new cloud supplier"
        ],
        3,
        "Correct. Faster stock updates mean quicker answers and fewer cancelled orders. That is the improvement after adoption.",
        "Not quite. Buying scanners and choosing suppliers are actions or decisions. A benefit is the improvement that results."
      ),
      mc(
        "week-11-ops-delays",
        2,
        "A regional bus company adds live tracking and sends delay alerts to passengers' phones. What is the most likely operational benefit?",
        "Passengers wait less at stops because they know when the bus will really arrive",
        [
          "Buses stop needing drivers",
          "Every bus will run exactly on time in all weather",
          "The company no longer needs timetables"
        ],
        1,
        "Correct. Live information reduces waiting and uncertainty. It does not remove every delay.",
        "Not quite. Technology can reduce delays, but it rarely removes them completely, and it does not remove drivers or timetables."
      )
    ]
  ),
  build(
    "week-11-ops-processes",
    "Improving business processes",
    "Explain how technology can streamline the steps in a business process.",
    "Teaching",
    5,
    [
      "A business process is a series of steps that turns a request into a result, such as booking an appointment or handling a refund. A technology can improve a process by removing steps, reducing errors or making the steps clearer.",
      "Example: a dental practice used paper forms that reception staff retyped into a computer. After it introduced online forms linked to a cloud booking system, patients type their own details once, and an Artificial Intelligence (AI) chatbot answers common booking questions. The process has fewer steps and fewer typing mistakes."
    ],
    [
      mc(
        "week-11-ops-processes",
        1,
        "Which result shows an improved business process at the dental practice?",
        "Patient details are entered once and flow straight into the booking system with fewer mistakes",
        [
          "Reception staff retype every form twice to be safe",
          "Patients are asked to fill in more paper forms",
          "The practice buys a chatbot but never uses it"
        ],
        2,
        "Correct. Fewer steps and fewer errors are clear process improvements.",
        "Not quite. Retyping forms and unused tools do not improve the process. Look for fewer steps or fewer errors."
      ),
      mc(
        "week-11-ops-processes",
        2,
        "Why is 'we installed a new system' not enough to explain a process benefit?",
        "It describes an action, not what changed in the way work is done",
        [
          "Installing systems never changes any process",
          "Process benefits only matter to large companies",
          "A benefit must always be a number in pounds"
        ],
        1,
        "Correct. A strong explanation says what changed in the steps, speed or accuracy of the process.",
        "Not quite. Installation is the action. The benefit is what is better because of it."
      )
    ]
  ),
  build(
    "week-11-ops-manual",
    "Reducing unnecessary manual work",
    "Explain how technology can take over routine manual tasks so staff can focus elsewhere.",
    "Teaching",
    5,
    [
      "Manual work means tasks done by hand that a system could do reliably, such as typing in addresses, copying figures between spreadsheets or checking forms for missing details. The word 'unnecessary' matters: some tasks still need human judgement.",
      "Example: a courier firm had staff typing delivery addresses from paper notes. With AI that reads handwriting and scanned labels, most addresses enter the system automatically. Staff only check the few that the system cannot read, and spend more time helping customers with problems."
    ],
    [
      mc(
        "week-11-ops-manual",
        1,
        "Which task is the best example of unnecessary manual work that technology could reduce?",
        "Typing the same delivery address into two different systems",
        [
          "Deciding how to handle an upset customer",
          "Judging whether a damaged parcel needs a special apology",
          "Choosing which charity the firm supports"
        ],
        3,
        "Correct. Copying the same data by hand is routine and can be automated. The other tasks need human judgement.",
        "Not quite. Tasks needing empathy or judgement are not usually unnecessary manual work."
      ),
      mc(
        "week-11-ops-manual",
        2,
        "What is a realistic benefit of automating address entry at the courier firm?",
        "Staff spend less time typing and more time solving customer problems",
        [
          "The firm will never make a mistake again",
          "All staff will no longer be needed",
          "Customers will stop sending parcels"
        ],
        2,
        "Correct. The gain is time moved to more valuable work, with fewer typing errors.",
        "Not quite. Automation reduces routine work but does not guarantee zero mistakes or remove every job."
      )
    ]
  ),
  build(
    "week-11-ops-resources",
    "Making better use of resources",
    "Use before and after examples to show how IoT, robotics, AI and cloud help organisations use resources well.",
    "Teaching",
    6,
    [
      "Resources are the things an organisation uses to work: staff time, stock, equipment, space and energy. Technology can help an organisation get more from the same resources. Internet of Things (IoT) sensors show what is happening, robotics handles repeat physical tasks, Artificial Intelligence (AI) spots patterns and cloud computing shares information.",
      "Before and after example at a small warehouse. Before: two staff spent three hours each day walking the aisles to count pallets, and stock records were often out of date. After: IoT scanners and a cloud dashboard track pallets automatically, counting takes thirty minutes, and the two staff spend the saved time packing orders.",
      {
        title: "Describe the change",
        text: "A good explanation names the resource, says what was happening before, what happens after, and what improved."
      }
    ],
    [
      mc(
        "week-11-ops-resources",
        1,
        "Which resource is used better in the warehouse example?",
        "Staff time, because counting takes less time and packing gets more time",
        [
          "Pallets, because there are now fewer of them",
          "Aisles, because they are now longer",
          "Dashboards, because staff must read them all day"
        ],
        1,
        "Correct. The same staff do more useful work in the same hours.",
        "Not quite. The saved resource in the example is staff time, which moved from counting to packing."
      ),
      mc(
        "week-11-ops-resources",
        2,
        "Which pairing of technology and resource benefit is most sensible?",
        "Robotics: a robot moves boxes along a conveyor so staff avoid heavy lifting",
        [
          "Cloud computing: it physically carries boxes between rooms",
          "IoT sensors: they pack and seal every box",
          "AI: it replaces the need for any stock records"
        ],
        0,
        "Correct. Robotics suits repeated physical tasks and can reduce strain for staff.",
        "Not quite. Match the technology to the job it actually does: sensors report, cloud shares, AI analyses, robotics moves things."
      ),
      mc(
        "week-11-ops-resources",
        3,
        "Why use a before and after description?",
        "It shows the improvement clearly by comparing the same process in two states",
        [
          "It lets the organisation hide the costs",
          "It proves the technology will work everywhere",
          "It replaces the need for any measurements"
        ],
        3,
        "Correct. Comparing before and after makes the benefit visible and easier to measure.",
        "Not quite. Before and after is a comparison tool. It does not hide costs or guarantee results elsewhere."
      )
    ]
  ),

  /* ---------------- Sales ---------------- */
  build(
    "week-11-sales-reach",
    "Reaching more potential customers",
    "Explain how digital and mobile technologies can extend an organisation's reach.",
    "Teaching",
    5,
    [
      "Reach means how many potential customers can find out about an organisation. Social media, mobile apps and online shops let a small organisation be seen far beyond its street or town.",
      "Example: Maple Lane Bakery only served people who walked past. After it opened an online shop and shared photos on social media, people across the region could order celebration cakes. Reach has grown. Sales may follow, but this is a potential benefit, not a guaranteed one."
    ],
    [
      mc(
        "week-11-sales-reach",
        1,
        "Which statement about Maple Lane Bakery is worded most accurately?",
        "The online shop gives the bakery the potential to reach more customers across the region",
        [
          "The online shop guarantees the bakery will double its sales",
          "Social media removes the need for good products",
          "Only customers who walk past can ever order"
        ],
        3,
        "Correct. It describes a realistic potential benefit without overclaiming.",
        "Not quite. Technology can create opportunities, but sales depend on products, price and marketing as well."
      ),
      mc(
        "week-11-sales-reach",
        2,
        "Which technology most directly increases reach for a small local business?",
        "A social media page sharing photos and offers with people nearby and further away",
        [
          "A sensor that checks the oven temperature",
          "An internal cloud folder for staff rotas",
          "A robot arm that stacks storage boxes"
        ],
        2,
        "Correct. Social media puts the business in front of many potential customers.",
        "Not quite. The other options help operations but do not extend reach to new customers."
      )
    ]
  ),
  build(
    "week-11-sales-experience",
    "Improving customer experiences",
    "Explain how technology can make buying easier and more enjoyable for customers.",
    "Teaching",
    5,
    [
      "Customer experience is how easy, quick and pleasant it feels to deal with an organisation. A better experience can make customers more likely to return.",
      "Example: a furniture retailer adds an Augmented Reality (AR) app so customers can see a sofa in their own living room through a phone camera. It also adds mobile payments and an Artificial Intelligence (AI) chatbot for delivery questions. Customers choose with more confidence and spend less time waiting."
    ],
    [
      mc(
        "week-11-sales-experience",
        1,
        "How does AR improve the furniture customer's experience?",
        "Customers can check size and style at home, so they feel more confident before buying",
        [
          "Customers pay more for the same sofa",
          "Customers must visit the shop three times",
          "The sofa is delivered before it is ordered"
        ],
        1,
        "Correct. Seeing the product in context reduces doubt and wasted trips.",
        "Not quite. A better experience makes buying easier or more confident, not more expensive or slower."
      ),
      mc(
        "week-11-sales-experience",
        2,
        "Which change is mainly a customer experience benefit?",
        "A chatbot answers delivery questions at any time of day",
        [
          "The firm negotiates a cheaper warehouse lease",
          "Managers move to a different office floor",
          "Staff holiday dates are stored in the cloud"
        ],
        0,
        "Correct. Quick answers at any time directly improve how customers feel.",
        "Not quite. Leases, office moves and staff records may matter, but they do not directly change the customer's experience."
      )
    ]
  ),
  build(
    "week-11-sales-personalise",
    "Personalising product recommendations",
    "Apply AI-based personalisation to retail scenarios and explain the benefit.",
    "Application",
    6,
    [
      "Personalising means showing each customer products that suit them. Artificial Intelligence (AI) looks at past purchases, browsing and similar customers to suggest items. The benefit is that customers find useful products faster, and the organisation has more chances to make a sale.",
      "Read each scenario and choose the answer that explains a benefit rather than just naming the tool."
    ],
    [
      mc(
        "week-11-sales-personalise",
        1,
        "A customer often buys dog food from Harbour View Stores. The website now suggests dog treats at checkout. What is the best explanation of the benefit?",
        "The customer sees a relevant item easily, and the shop has a better chance of an extra sale",
        [
          "The shop now knows the customer's name",
          "The website has been redesigned in a new colour",
          "The customer is forced to buy the treats"
        ],
        3,
        "Correct. Relevance helps the customer and creates a possible extra sale.",
        "Not quite. The benefit is about relevant suggestions leading to easier choices and potential sales."
      ),
      mc(
        "week-11-sales-personalise",
        2,
        "A music streaming service recommends new bands based on listening history. Which outcome would show the benefit?",
        "Listeners discover more music they like and keep their subscription longer",
        [
          "All users hear exactly the same playlist",
          "The service stops collecting any listening data",
          "Subscription prices are hidden from customers"
        ],
        1,
        "Correct. Better discovery can improve satisfaction and customer retention.",
        "Not quite. Personalisation works by treating customers differently based on their interests."
      ),
      mc(
        "week-11-sales-personalise",
        3,
        "Which wording about personalised recommendations is most realistic?",
        "Recommendations could increase the chance of a customer buying more",
        [
          "Recommendations will make every customer buy more",
          "Recommendations remove the need for good stock",
          "Recommendations always raise sales by 50 per cent"
        ],
        2,
        "Correct. Sales increases are possible, not certain, so cautious wording is better.",
        "Not quite. Avoid promising exact or guaranteed sales increases because many other factors affect results."
      )
    ]
  ),
  activity(
    "week-11-sales-opportunities",
    "Increasing purchasing opportunities",
    "Classify technologies by the type of purchasing opportunity they create, remembering sales gains are potential.",
    "Classification",
    [
      heading("week-11-sales-opportunities-h", "Increasing purchasing opportunities"),
      para(
        "week-11-sales-opportunities-p1",
        "A purchasing opportunity is a moment or place where a customer could buy. Artificial Intelligence (AI), Augmented Reality (AR), mobile technology, social media and analytics each create different opportunities."
      ),
      para(
        "week-11-sales-opportunities-p2",
        "Remember that these are potential benefits. A customer may see an offer and still choose not to buy, so organisations should say 'could increase' rather than 'will increase' sales."
      ),
      classify(
        "week-11-sales-opportunities-q1",
        "Match each example to the technology that creates the purchasing opportunity.",
        [
          { id: "ai", label: "AI" },
          { id: "ar", label: "AR" },
          { id: "mobile", label: "Mobile" },
          { id: "social", label: "Social media" },
          { id: "analytics", label: "Analytics" }
        ],
        [
          {
            id: "o1",
            text: "A shop suggests a matching jacket based on what a customer has bought before",
            correctCategoryId: "ai"
          },
          {
            id: "o2",
            text: "A customer previews a rug on their own floor through a phone camera",
            correctCategoryId: "ar"
          },
          {
            id: "o3",
            text: "A commuter orders and pays through a shop app while on the train",
            correctCategoryId: "mobile"
          },
          {
            id: "o4",
            text: "Viewers buy a product directly from a shared video post",
            correctCategoryId: "social"
          },
          {
            id: "o5",
            text: "A sales dashboard shows which products sell best at weekends, so offers are timed to match",
            correctCategoryId: "analytics"
          }
        ],
        {
          correct:
            "Well sorted. Each technology opens a different chance to buy, and each one gives potential rather than guaranteed sales.",
          incorrect:
            "Not quite. Ask what creates the chance to buy: a suggestion (AI), a preview (AR), buying on the move (mobile), a shared post (social media) or insight into buying patterns (analytics)."
        }
      ),
      mc(
        "week-11-sales-opportunities",
        2,
        "Which sentence is best for a clear explanation with reason and technology?",
        "Mobile payments could increase sales by letting customers buy wherever they are",
        [
          "Mobile payments will definitely double sales",
          "Mobile payments are the only way to sell anything",
          "Mobile payments make customers love every product"
        ],
        1,
        "Correct. It names a mechanism (buying anywhere) and uses cautious wording.",
        "Not quite. Strong answers explain how the benefit could happen and avoid certain claims."
      )
    ],
    7
  ),

  /* ---------------- Productivity ---------------- */
  build(
    "week-11-prod-more-tasks",
    "Completing more tasks",
    "Explain how technology helps staff complete more work in the same time.",
    "Teaching",
    5,
    [
      "Productivity means how much useful work is completed in a given time. If technology speeds up routine steps, the same team can complete more tasks without working longer hours.",
      "Example: a small insurance office used to spend around twenty minutes drafting each claim reply. Artificial Intelligence (AI) now suggests a first draft from the claim details. Staff check and adjust the draft in about ten minutes, so more claims are answered each day."
    ],
    [
      mc(
        "week-11-prod-more-tasks",
        1,
        "Which result shows improved productivity at the insurance office?",
        "The team answers more claims each day with the same number of staff",
        [
          "The team takes longer on each claim to be careful",
          "The office has more computers than people",
          "Customers send fewer claims"
        ],
        3,
        "Correct. More completed work from the same resources is a productivity gain.",
        "Not quite. Productivity is about work completed relative to time or people, not equipment counts or customer behaviour."
      ),
      mc(
        "week-11-prod-more-tasks",
        2,
        "Why do staff still check the AI draft?",
        "AI can make mistakes, so human checking keeps the quality of replies high",
        [
          "Checking is required by law for every email",
          "AI drafts are always wrong",
          "Checking makes the draft take longer on purpose"
        ],
        2,
        "Correct. A good productivity gain keeps quality as well as speed.",
        "Not quite. AI helps with a first draft, but checking protects accuracy."
      )
    ]
  ),
  build(
    "week-11-prod-repetitive",
    "Reducing repetitive work",
    "Apply the idea of repetitive work to an organisation of your choice.",
    "Application",
    7,
    [
      "Repetitive work means doing the same simple task again and again, such as entering the same data, sending similar reminders or checking the same list. It can be tiring and prone to errors. Technology such as cloud automation tools, Artificial Intelligence (AI) or robotics can take over much of it.",
      "A benefit is not only saved time. Staff may feel more engaged because they spend more of the day on varied, skilled work."
    ],
    [
      mc(
        "week-11-prod-repetitive",
        1,
        "Which task is most repetitive and so a good candidate for technology?",
        "Sending the same appointment reminder text to dozens of patients every day",
        [
          "Designing a new logo for a campaign",
          "Interviewing a candidate for a role",
          "Deciding what to say in a difficult complaint"
        ],
        1,
        "Correct. Routine reminders can be automated reliably.",
        "Not quite. Creative and people-focused tasks are less suitable for automation."
      ),
      short(
        "week-11-prod-repetitive-q2",
        "Choose any organisation. Describe one repetitive task there and explain how an emerging technology could reduce it. What would the benefit be?",
        "A satisfactory answer names the organisation and task, links a suitable technology to the task, explains how it would reduce the repetition, and states the benefit (for example time saved, fewer errors or staff doing more skilled work). Write at least 200 characters.",
        200
      )
    ]
  ),
  build(
    "week-11-prod-support",
    "Supporting employees",
    "Explain how technology supports staff to do their jobs well rather than simply replacing them.",
    "Teaching",
    5,
    [
      "Technology can support employees by giving them information, guidance or tools at the right moment. This can make work safer, quicker and less stressful.",
      "Example: a lift maintenance firm gives engineers Augmented Reality (AR) glasses that show repair steps over the equipment they are fixing, with a cloud link to an expert who can see the same view. New engineers learn faster and fewer repeat visits are needed."
    ],
    [
      mc(
        "week-11-prod-support",
        1,
        "How does AR support the maintenance engineers?",
        "It shows repair steps on the equipment and lets them get help from an expert remotely",
        [
          "It removes the need for any engineer to be present",
          "It makes the lifts move faster",
          "It sends engineers home earlier every day"
        ],
        0,
        "Correct. The technology guides the engineer, so the engineer remains central.",
        "Not quite. Supporting employees means helping them do the job, not replacing them or changing the equipment itself."
      ),
      mc(
        "week-11-prod-support",
        2,
        "Which is the best example of technology supporting employees?",
        "A wearable alert warns a warehouse worker when a forklift is approaching",
        [
          "A company monitors every key press to punish slow typing",
          "A company removes all training so staff learn alone",
          "A company stores staff names in a spreadsheet"
        ],
        2,
        "Correct. Safety alerts help staff do the job more safely.",
        "Not quite. Support means helping the employee succeed, not just monitoring or recording them."
      )
    ]
  ),
  build(
    "week-11-prod-output",
    "Increasing output with before and after figures",
    "Use simple before and after figures to show productivity gains and their limits.",
    "Knowledge check",
    7,
    [
      "Output is the amount of work or products completed. A simple way to show a benefit is to compare output before and after adopting technology.",
      "Example: before a new cloud order system, a team processed 120 orders a day. After, it processes 156 orders a day. The increase is 156 minus 120, which is 36 orders. As a share of the starting figure, 36 divided by 120 is 30 per cent.",
      {
        title: "Figures need context",
        text: "A higher output figure is a good sign, but check quality too. Processing more orders is not a benefit if many of them contain errors."
      }
    ],
    [
      mc(
        "week-11-prod-output",
        1,
        "Harbour View Stores processed 45 returns a day before using a cloud returns tool and 60 a day after. What is the increase?",
        "15 returns a day, which is about 33 per cent",
        [
          "15 returns a day, which is about 15 per cent",
          "60 returns a day, which is 60 per cent",
          "105 returns a day, which is about 233 per cent"
        ],
        2,
        "Correct. 60 minus 45 is 15, and 15 divided by 45 is about one third.",
        "Not quite. Subtract before from after to find the increase (15), then divide by the starting figure (45) for the percentage."
      ),
      mc(
        "week-11-prod-output",
        2,
        "A warehouse packs 200 parcels a day before and 260 after adopting robotics. What is the percentage increase?",
        "30 per cent",
        ["26 per cent", "60 per cent", "23 per cent"],
        0,
        "Correct. The increase is 60, and 60 divided by 200 is 30 per cent.",
        "Not quite. Increase is 260 minus 200 = 60. Divide 60 by the starting figure, 200."
      ),
      mc(
        "week-11-prod-output",
        3,
        "Why should an organisation check quality as well as output?",
        "More output is not a real benefit if the extra work contains more mistakes",
        [
          "Quality is only important for small organisations",
          "Output figures are always inaccurate",
          "Quality checks make output figures disappear"
        ],
        1,
        "Correct. A real benefit needs good output and good quality together.",
        "Not quite. Output and quality both matter, whatever the organisation size."
      )
    ]
  ),

  /* ---------------- Cost savings ---------------- */
  build(
    "week-11-cost-waste",
    "Reducing waste",
    "Explain how technology can reduce wasted materials, food, time and unsold stock.",
    "Teaching",
    5,
    [
      "Waste is anything an organisation pays for but does not use well: spoiled food, unsold stock, scrap materials or wasted time. Reducing waste saves money and is often better for the environment.",
      "Example: a cafe chain used Artificial Intelligence (AI) forecasting that compares past sales with weather and local events. It now bakes closer to the number of pastries it expects to sell. Internet of Things (IoT) fridge sensors also warn staff if temperatures rise, so food is not spoiled. Less food is thrown away."
    ],
    [
      mc(
        "week-11-cost-waste",
        1,
        "How does AI forecasting reduce waste at the cafe chain?",
        "It helps the cafes bake closer to expected demand, so fewer pastries go unsold",
        [
          "It makes pastries last forever on the shelf",
          "It forces customers to buy more pastries",
          "It removes the need to check sell-by dates"
        ],
        3,
        "Correct. Better demand forecasts reduce overproduction and food waste.",
        "Not quite. Forecasting predicts demand. It does not change how long food lasts or force purchases."
      ),
      mc(
        "week-11-cost-waste",
        2,
        "What do IoT fridge sensors add to waste reduction?",
        "They give early warnings of temperature problems so food can be saved or moved",
        [
          "They cook the food for staff",
          "They guarantee food will never spoil",
          "They count customers at the door"
        ],
        1,
        "Correct. Early warnings let staff act before food spoils.",
        "Not quite. Sensors report conditions. They cannot guarantee nothing spoils."
      )
    ]
  ),
  build(
    "week-11-cost-energy",
    "Reducing unnecessary energy consumption",
    "Explain how smart technology can cut energy use and costs.",
    "Teaching",
    5,
    [
      "Energy is a running cost. Unnecessary consumption means using power when it is not needed, such as heating empty rooms or leaving lights on overnight.",
      "Example: Northgate Leisure Centre fitted Internet of Things (IoT) sensors that detect whether rooms are in use, and linked them to smart heating and lighting controlled from the cloud. Empty studios are no longer heated or lit at full power. The centre can compare monthly energy bills before and after to see the saving."
    ],
    [
      mc(
        "week-11-cost-energy",
        1,
        "Which result shows reduced unnecessary energy use at Northgate Leisure Centre?",
        "Empty studios use much less heating and lighting than before",
        [
          "More lights are left on to look welcoming",
          "Heating runs at full power all day",
          "Sensors are installed but never connected"
        ],
        2,
        "Correct. Matching energy use to real need is the benefit.",
        "Not quite. The benefit is lower use of energy when it is not needed."
      ),
      mc(
        "week-11-cost-energy",
        2,
        "Which measurement would best show the energy benefit?",
        "Comparing monthly energy bills or units used before and after, in similar weather",
        [
          "Counting how many sensors were bought",
          "Asking staff to guess how warm it feels",
          "Comparing last year's bills with a different building"
        ],
        0,
        "Correct. Before and after energy figures are a clear, fair measure, especially if the weather is similar.",
        "Not quite. The number of sensors is not a result, and comparing different buildings is not a fair test."
      )
    ]
  ),
  build(
    "week-11-cost-admin",
    "Reducing administrative costs",
    "Apply the idea of administrative savings to realistic office scenarios.",
    "Application",
    7,
    [
      "Administrative costs come from paperwork and office tasks: entering data, processing invoices, scheduling and filing. Cloud software and Artificial Intelligence (AI) can automate much of this, which lowers the staff time and printing costs involved.",
      "Example: a small accountancy firm scans supplier invoices with AI that reads the totals and dates and posts them into a cloud accounting system. Staff only review exceptions."
    ],
    [
      mc(
        "week-11-cost-admin",
        1,
        "Which change would most likely reduce administrative costs?",
        "Invoices are read and recorded automatically, with staff checking only unusual ones",
        [
          "Every invoice is printed twice and filed in two cabinets",
          "Staff retype each invoice into three spreadsheets",
          "Staff are asked to work longer to finish the paperwork"
        ],
        0,
        "Correct. Automation reduces staff time and paper.",
        "Not quite. Extra printing and retyping increase administrative cost."
      ),
      mc(
        "week-11-cost-admin",
        2,
        "A school office replaces paper permission slips with an online form linked to the cloud. What is a likely benefit?",
        "Less printing and chasing, and parents' answers are collected in one place",
        [
          "No parent ever forgets to reply",
          "The school no longer needs an office",
          "Pupils learn faster in every subject"
        ],
        1,
        "Correct. Savings come from reduced printing, handling and chasing. It will not remove every missed reply.",
        "Not quite. The benefit is limited to administration. It cannot guarantee replies or improve learning directly."
      ),
      short(
        "week-11-cost-admin-q3",
        "Choose an organisation you know. Explain one administrative task that costs time or money, and how an emerging technology could reduce that cost.",
        "A satisfactory answer names the organisation, identifies the admin task, links a suitable technology (for example cloud forms, AI document reading or scheduling tools) and explains how time, paper or staff cost would fall. Write at least 200 characters.",
        200
      )
    ]
  ),
  activity(
    "week-11-cost-maintenance",
    "Reducing avoidable maintenance",
    "Classify benefits and costs of predictive maintenance technology.",
    "Classification",
    [
      heading("week-11-cost-maintenance-h", "Reducing avoidable maintenance"),
      para(
        "week-11-cost-maintenance-p1",
        "Maintenance is the work needed to keep equipment running. Avoidable maintenance includes emergency repairs after breakdowns that could have been prevented. Predictive maintenance uses Internet of Things (IoT) sensors to measure vibration or temperature, cloud systems to collect the data and Artificial Intelligence (AI) to warn when a part is likely to fail."
      ),
      para(
        "week-11-cost-maintenance-p2",
        "Example: a bus depot fits sensors to engines. The system warns that a part is wearing, so the part is replaced during a quiet night instead of failing on the road."
      ),
      callout(
        "week-11-cost-maintenance-c",
        "Technology also has costs",
        "Sensors, software subscriptions, installation and staff training all cost money and time. A fair explanation of benefits mentions that these implementation and ongoing costs exist."
      ),
      classify(
        "week-11-cost-maintenance-q1",
        "Sort each item as a possible benefit or an implementation or ongoing cost.",
        [
          { id: "benefit", label: "Possible benefit" },
          { id: "cost", label: "Implementation or ongoing cost" }
        ],
        [
          {
            id: "k1",
            text: "Fewer emergency breakdowns on the road",
            correctCategoryId: "benefit"
          },
          {
            id: "k2",
            text: "Buying and fitting sensors to every engine",
            correctCategoryId: "cost"
          },
          {
            id: "k3",
            text: "Planned servicing during quiet hours",
            correctCategoryId: "benefit"
          },
          {
            id: "k4",
            text: "Monthly fee for the cloud analytics service",
            correctCategoryId: "cost"
          },
          {
            id: "k5",
            text: "Lower repair bills because parts are replaced before they cause bigger damage",
            correctCategoryId: "benefit"
          },
          {
            id: "k6",
            text: "Time spent training mechanics to read the alerts",
            correctCategoryId: "cost"
          }
        ],
        {
          correct:
            "Well sorted. The depot gains fewer breakdowns and lower repair bills, but it pays for sensors, subscriptions and training, so the net benefit must be checked.",
          incorrect:
            "Not quite. Benefits are improvements the depot gets (fewer breakdowns, planned servicing, lower repair bills). Costs are what it spends to set up and run the system."
        }
      ),
      mc(
        "week-11-cost-maintenance",
        2,
        "Why should a benefits explanation mention costs of the technology?",
        "Because the real saving depends on benefits minus the implementation and running costs",
        [
          "Because costs prove that the technology failed",
          "Because benefits should never be mentioned alongside costs",
          "Because all technologies cost exactly the same"
        ],
        3,
        "Correct. A balanced view compares what is gained with what is spent.",
        "Not quite. Costs do not mean failure. They are part of judging whether the benefit is worthwhile."
      )
    ],
    7
  ),

  /* ---------------- Brand image ---------------- */
  build(
    "week-11-brand-meaning",
    "What brand image means",
    "Define brand image and show how it differs from a logo or a product.",
    "Teaching",
    5,
    [
      "Brand image is what customers and the public think and feel about an organisation. It comes from experiences such as service quality, reliability, honesty and how modern the organisation seems. A logo is part of a brand, but the brand image is the overall impression.",
      "Example: Harbour View Stores is known locally for friendly staff and helpful advice. That reputation is part of its brand image. Using technology can strengthen that image, for example by making it easier to check stock, or weaken it if the technology makes service worse."
    ],
    [
      mc(
        "week-11-brand-meaning",
        1,
        "Which statement best defines brand image?",
        "The overall impression customers have of an organisation",
        [
          "The picture used as the company logo",
          "The price of the most expensive product",
          "The number of staff the organisation employs"
        ],
        3,
        "Correct. Brand image is about perceptions, built from many experiences.",
        "Not quite. A logo is only one part. Brand image is the overall impression formed by customer experiences."
      ),
      mc(
        "week-11-brand-meaning",
        2,
        "Which experience is most likely to strengthen a shop's brand image?",
        "Customers find that stock information online is accurate and orders arrive on time",
        [
          "A new logo is added to the carrier bags",
          "Staff change their uniform colour",
          "The shop changes its opening hours without telling anyone"
        ],
        1,
        "Correct. Reliable service builds a good reputation more than cosmetic changes do.",
        "Not quite. Appearance matters a little, but dependable service shapes brand image the most."
      )
    ]
  ),
  build(
    "week-11-brand-perception",
    "Improving customer perceptions",
    "Apply the idea of customer perception to technology adoption scenarios.",
    "Application",
    7,
    [
      "Customer perception is how customers see an organisation. Technology can improve perception when it makes service faster, fairer or more convenient. For example, tracking a delivery on a phone map can make customers feel informed and valued.",
      "Perception changes when customers notice a difference. Explain what customers notice, then explain how they are likely to feel."
    ],
    [
      mc(
        "week-11-brand-perception",
        1,
        "A pharmacy adds a mobile app that shows when prescriptions are ready. How might customer perception improve?",
        "Customers feel the pharmacy is convenient because they avoid unnecessary trips",
        [
          "Customers think the pharmacy is hiding information",
          "Customers believe the medicines have changed",
          "Customers feel the pharmacy has become slower"
        ],
        2,
        "Correct. Convenience and clear information improve how customers see the pharmacy.",
        "Not quite. Perception improves when customers notice better convenience or clearer information."
      ),
      mc(
        "week-11-brand-perception",
        2,
        "Which customer comment would suggest improved perception after a technology change?",
        "I like that I can see exactly where my parcel is, so I trust their updates",
        [
          "I never know what is happening with my order",
          "I liked it better when nobody replied to messages",
          "The app crashes whenever I try to pay"
        ],
        0,
        "Correct. The customer links the technology to a better feeling about the organisation.",
        "Not quite. The other comments describe worse experiences."
      ),
      short(
        "week-11-brand-perception-q3",
        "Choose one organisation and one emerging technology. Explain how the technology could improve how customers see the organisation.",
        "A satisfactory answer names the organisation and technology, explains what customers would notice (for example faster service or clearer information), and says how that could change their opinion. Write at least 200 characters.",
        200
      )
    ]
  ),
  build(
    "week-11-brand-innovation",
    "Demonstrating innovation",
    "Explain how using new technology can show an organisation is modern, and why it must add real value.",
    "Teaching",
    5,
    [
      "Innovation means using new ideas or methods. When an organisation adopts emerging technology, customers, partners and future employees may see it as forward-looking. This can improve its brand image.",
      "Example: a restaurant uses an Augmented Reality (AR) menu that shows dishes in 3D on the table. Diners enjoy it and talk about it online. However, if the menu is slow or confusing, the restaurant may look as if it is using technology only for show. The innovation must also make something better.",
      {
        title: "Innovation with a purpose",
        text: "Demonstrating innovation is strongest when it solves a real customer problem, such as helping diners choose dishes with confidence."
      }
    ],
    [
      mc(
        "week-11-brand-innovation",
        1,
        "Why might the AR menu help the restaurant's brand image?",
        "It shows the restaurant is modern and gives diners a useful, memorable way to choose",
        [
          "It makes the food cheaper to produce",
          "It stops customers using their phones",
          "It guarantees every table is full"
        ],
        1,
        "Correct. A useful new idea can create a modern, positive impression.",
        "Not quite. The AR menu does not change food costs or guarantee bookings. Its benefit is the impression and usefulness."
      ),
      mc(
        "week-11-brand-innovation",
        2,
        "When could using new technology harm an organisation's image?",
        "When it is used just to look modern but is hard to use and adds no value",
        [
          "When it solves a problem that customers care about",
          "When staff are trained to use it well",
          "When customers are told how to give feedback"
        ],
        2,
        "Correct. Innovation without usefulness can look like a gimmick.",
        "Not quite. Technology that solves real problems, with trained staff and feedback, tends to help the image."
      )
    ]
  ),
  build(
    "week-11-brand-trust",
    "Trust, satisfaction and the risk of poor implementation",
    "Check understanding of how trust and satisfaction grow, and how poor implementation can damage reputation.",
    "Knowledge check",
    7,
    [
      "Trust means customers believe the organisation will do what it promises. Satisfaction means they are happy with the service. Good use of technology, such as accurate delivery updates or quick support, can build both.",
      "Poor implementation can do the opposite. A chatbot that cannot pass a customer to a person, a booking system that double-books, or weak protection of personal data can make customers angry and lose trust. Bad news travels quickly on social media, so reputation can suffer."
    ],
    [
      mc(
        "week-11-brand-trust",
        1,
        "Which action is most likely to build customer trust when introducing a chatbot?",
        "Letting customers reach a person easily when the chatbot cannot help",
        [
          "Removing all phone numbers and email addresses",
          "Hiding the fact that a chatbot is being used",
          "Switching the chatbot on without any testing"
        ],
        3,
        "Correct. Easy escalation shows the organisation values customers.",
        "Not quite. Removing contact options, hiding the chatbot and skipping testing all risk lowering trust."
      ),
      mc(
        "week-11-brand-trust",
        2,
        "A new booking app double-books several customers on its first weekend. What is the most likely effect on brand image?",
        "Customer satisfaction falls and the organisation may gain a reputation for poor service",
        [
          "Customers see the organisation as more innovative",
          "Customers become more loyal because the app is new",
          "There is no effect because technology is always trusted"
        ],
        1,
        "Correct. A visible failure can quickly damage trust, even if the idea was good.",
        "Not quite. Customers judge the experience, not the intention. Poor implementation can harm reputation."
      ),
      mc(
        "week-11-brand-trust",
        3,
        "Which step best reduces the risk of reputational harm from a new system?",
        "Testing with a small group, training staff and listening to feedback before a full launch",
        [
          "Launching to everyone on the busiest day of the year",
          "Waiting until customers complain before any checks",
          "Telling staff not to mention problems"
        ],
        2,
        "Correct. Careful testing, training and feedback help problems to be fixed before they spread.",
        "Not quite. Risk is reduced by preparing and listening, not by rushing or hiding issues."
      )
    ]
  ),

  /* ---------------- Measurement ---------------- */
  activity(
    "week-11-measure-ways",
    "Accessible ways to measure benefits",
    "Classify simple measurements by what they show: time, money, customer views or work completed.",
    "Classification",
    [
      heading("week-11-measure-ways-h", "Accessible ways to measure benefits"),
      para(
        "week-11-measure-ways-p1",
        "A benefit is easier to prove if it can be measured. Organisations do not need complicated statistics. Simple figures such as waiting times, sales, satisfaction scores, tasks completed, costs, energy use, delivery times and complaints are enough to start."
      ),
      para(
        "week-11-measure-ways-p2",
        "Choose a measure that fits the benefit you claim. If the benefit is faster service, measure time. If it is happier customers, measure satisfaction or complaints."
      ),
      classify(
        "week-11-measure-ways-q1",
        "Sort each measurement by what it mainly shows.",
        [
          { id: "time", label: "Time" },
          { id: "money", label: "Money and resources" },
          { id: "customer", label: "Customer views" },
          { id: "work", label: "Work completed" }
        ],
        [
          {
            id: "w1",
            text: "Average waiting time at the checkout",
            correctCategoryId: "time"
          },
          {
            id: "w2",
            text: "Average delivery time in days",
            correctCategoryId: "time"
          },
          {
            id: "w3",
            text: "Monthly sales in pounds",
            correctCategoryId: "money"
          },
          {
            id: "w4",
            text: "Monthly energy use or energy bill",
            correctCategoryId: "money"
          },
          {
            id: "w5",
            text: "Customer satisfaction survey score",
            correctCategoryId: "customer"
          },
          {
            id: "w6",
            text: "Number of complaints each month",
            correctCategoryId: "customer"
          },
          {
            id: "w7",
            text: "Tasks completed per employee per day",
            correctCategoryId: "work"
          },
          {
            id: "w8",
            text: "Orders processed per hour",
            correctCategoryId: "work"
          }
        ],
        {
          correct:
            "Well sorted. Time, money, customer views and work completed are four easy families of measures that match common benefits.",
          incorrect:
            "Not quite. Decide what each figure shows: how long something takes, what it costs or earns, what customers think, or how much work is done."
        }
      ),
      mc(
        "week-11-measure-ways",
        2,
        "A clinic wants to show that online booking has reduced delays. Which measure fits best?",
        "Average time patients wait for an appointment",
        [
          "Number of posters in the waiting room",
          "Number of staff with a mobile phone",
          "Colour of the clinic website"
        ],
        1,
        "Correct. Waiting time directly measures the delay benefit.",
        "Not quite. A good measure must be linked directly to the benefit being claimed."
      )
    ],
    7
  ),
  build(
    "week-11-measure-before-after",
    "Straightforward before and after figures",
    "Use before and after figures to judge whether technology helped achieve the objective.",
    "Application",
    8,
    [
      "To judge a benefit, record a figure before adopting the technology (the baseline), record the same figure afterwards, and compare both to the objective. The question is: did the technology help achieve the objective?",
      "Compare like with like. If the figures cover different months, groups or measures, the comparison is not fair."
    ],
    [
      mc(
        "week-11-measure-before-after",
        1,
        "Harbour View Stores wants click-and-collect orders ready in under 8 minutes. Average time was 12 minutes before and 7 minutes after new cloud picking lists. Did it meet its objective?",
        "Yes, because 7 minutes is under the 8 minute target and 5 minutes shorter than before",
        [
          "No, because 7 minutes is more than 12 minutes",
          "No, because the target was never measured",
          "Yes, but only because 12 minutes is under 8"
        ],
        3,
        "Correct. The after figure is below the target, and the improvement is 5 minutes.",
        "Not quite. Compare the after figure (7) with the target (under 8) and with the before figure (12)."
      ),
      mc(
        "week-11-measure-before-after",
        2,
        "A chatbot aimed to cut complaints by 25 per cent. Complaints fell from 40 a month to 34 a month. What is the fairest conclusion?",
        "Complaints fell by 15 per cent, so the technology helped but did not yet reach the objective",
        [
          "Complaints fell by 25 per cent, so the objective was met",
          "Complaints fell by 6 per cent, so nothing changed",
          "Complaints rose, so the chatbot failed completely"
        ],
        1,
        "Correct. A fall of 6 out of 40 is 15 per cent. It is progress but short of 25 per cent.",
        "Not quite. Work out the fall (40 minus 34 = 6), divide by 40 (15 per cent) and compare it with the 25 per cent objective."
      ),
      mc(
        "week-11-measure-before-after",
        3,
        "Which comparison would be unfair?",
        "Comparing December sales before a new app with March sales after it",
        [
          "Comparing the same week in two consecutive years",
          "Comparing a month before and a month after, with similar conditions",
          "Comparing the same shop's average waiting time before and after"
        ],
        0,
        "Correct. December is busy for many shops, so seasonal changes could hide or exaggerate the effect of the app.",
        "Not quite. A fair comparison uses similar conditions. Different seasons can distort the figures."
      ),
      mc(
        "week-11-measure-before-after",
        4,
        "What should an organisation record before introducing a technology so it can show a benefit later?",
        "A baseline figure for the measure it wants to improve",
        [
          "Only the cost of the technology",
          "Nothing, because benefits are obvious",
          "Only customers' favourite colours"
        ],
        2,
        "Correct. Without a baseline, there is nothing to compare against.",
        "Not quite. A baseline is the starting figure and makes the later comparison possible."
      )
    ]
  ),
  build(
    "week-11-measure-mixed",
    "Mixed results and unmet expectations",
    "Explain what to do when technology gives mixed results or does not deliver the expected benefit.",
    "Application",
    8,
    [
      "Results are not always clearly good or bad. A technology may speed up one measure while another stays the same or gets worse. An organisation should look at all the figures, not just the best one.",
      "Example: a courier firm introduces Artificial Intelligence (AI) route planning. Deliveries are 10 per cent faster, but complaints have not fallen and the software costs more than expected. This is a mixed result.",
      {
        title: "What to do next",
        text: "Possible next steps include checking why complaints have not fallen, training drivers, adjusting settings, comparing costs with savings, or deciding whether to continue."
      }
    ],
    [
      mc(
        "week-11-measure-mixed",
        1,
        "Which description of the courier firm's result is most accurate?",
        "Mixed: delivery speed improved, but complaints and costs show the expected benefit has not been fully achieved",
        [
          "A complete success because one figure improved",
          "A complete failure because costs rose",
          "Unknown because AI results cannot be measured"
        ],
        1,
        "Correct. Looking at all the measures gives a balanced judgement.",
        "Not quite. One good figure does not show complete success, and one weak figure does not show complete failure."
      ),
      mc(
        "week-11-measure-mixed",
        2,
        "What is the most sensible first step after a mixed result?",
        "Investigate why some measures did not improve, then adjust or review the plan",
        [
          "Ignore the weak measures",
          "Remove the technology immediately without checking anything",
          "Stop measuring so no one sees the problem"
        ],
        0,
        "Correct. Understanding the causes helps the organisation decide whether to improve, continue or stop.",
        "Not quite. Ignoring or hiding results prevents learning. Investigate first."
      ),
      short(
        "week-11-measure-mixed-q3",
        "The courier firm's AI route planning made deliveries 10 per cent faster, but complaints stayed the same and the software cost more than expected. Explain whether the investment achieved its expected benefit and suggest what the firm could do next.",
        "A satisfactory answer judges the result using more than one measure (speed, complaints, cost), says that the benefit is partly achieved or not fully achieved, and suggests a sensible next step such as investigating complaints, training staff or reviewing costs. Write at least 200 characters.",
        200
      )
    ]
  ),

  /* ---------------- Reflection ---------------- */
  activity(
    "week-11-reflection",
    "Reflection: benefits for a selected organisation",
    "Explain how two benefits of an emerging technology could be achieved.",
    "Reflection",
    [
      heading("week-11-reflection-h", "Reflection: benefits for a selected organisation"),
      para(
        "week-11-reflection-p1",
        "This is formative practice and summative-style preparation. It is not official assignment evidence and there is no model answer to copy. Choose an organisation and one emerging technology it could use. Harbour View Stores is fine if you want to use it."
      ),
      para(
        "week-11-reflection-p2",
        "Explain two potential benefits. Do not just list them. For each one, say how the technology could make it happen, for example: what changes in the process, who is affected, and how the organisation could measure the improvement."
      ),
      callout(
        "week-11-reflection-c",
        "Strong explanations",
        "Use cautious wording such as 'could' or 'is likely to'. Mention at least one simple measure (for example waiting time, tasks completed or complaints) and, if you can, one cost or limit of the technology."
      ),
      reflection(
        "week-11-reflection-q",
        "Choose an organisation and one emerging technology. Explain two potential benefits the organisation could gain. For each benefit, explain how the technology could achieve it and how the benefit could be measured.",
        500,
        "Sentence starters: The organisation I chose is... The technology is... The first benefit is... It could be achieved by... I could measure it by... The second benefit is... It could be achieved by... I could measure it by... Write at least 500 characters. Paste is disabled."
      )
    ],
    15
  )
];

const activityIds = week11Activities.map((item) => item.id);

if (activityIds.length !== 25 || new Set(activityIds).size !== 25) {
  console.error(`Expected 25 unique week-11 activities, found ${activityIds.length}.`);
  process.exit(1);
}
if (!activityIds.every((id) => id.startsWith("week-11-"))) {
  console.error("All week-11 activity IDs must start with week-11-.");
  process.exit(1);
}

const activitiesPath = path.join(ROOT, "activities.json");
const existing = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const withoutWeek11 = existing.filter((item) => !String(item.id || "").startsWith("week-11-"));
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek11, ...week11Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-11-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-11-session",
    "0.1.0",
    {
      title: "Week 11 session",
      kind: "session",
      summary:
        "One 1.5-hour session on benefits of emerging technologies, measurement and summative-style practice.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-11", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-11");
weeks.push(
  envelope(
    "lp.content.week",
    "week-11",
    "0.1.0",
    {
      teachingWeek: 11,
      title: "Benefits of Emerging Technologies",
      status: "planned",
      professionalPractice: "Explain benefits of emerging technologies for organisations",
      route: "week-11/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-11-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-11")) curriculum.relationships.weeks.push("week-11");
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
fs.writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`);

const typeCounts = {};
let questionBlocks = 0;
for (const act of week11Activities) {
  for (const b of act.blocks) {
    if (["single-choice", "classification", "short-response", "reflection"].includes(b.type)) {
      typeCounts[b.type] = (typeCounts[b.type] || 0) + 1;
      questionBlocks += 1;
    }
  }
}

console.log(
  JSON.stringify(
    {
      activities: activityIds.length,
      questionBlocks,
      types: typeCounts,
      ids: activityIds
    },
    null,
    2
  )
);
