#!/usr/bin/env node
"use strict";

/**
 * Author Week 10: Why organisations invest in emerging technologies.
 * Regenerates week-10 activities, session, week row and package.json.
 * Only week-10-* activities and the week-10 session/week rows are replaced.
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

/**
 * Local helper: builds a single-choice question and places the correct answer
 * in a rotating position so correctOptionId varies across a, b, c and d.
 */
const CORRECT_POSITIONS = [1, 3, 0, 2, 3, 0, 2, 1];
let mcCounter = 0;
function mc(id, prompt, correctLabel, wrongLabels, correctFeedback, incorrectFeedback) {
  const position = CORRECT_POSITIONS[mcCounter % CORRECT_POSITIONS.length];
  mcCounter += 1;
  const options = wrongLabels.slice();
  options.splice(position, 0, correctLabel);
  return sc(id, prompt, options, String.fromCharCode(97 + position), correctFeedback, incorrectFeedback);
}

const REASON_CATEGORIES = [
  { id: "productivity", label: "Productivity" },
  { id: "efficiency", label: "Efficiency" },
  { id: "growth", label: "Growth" },
  { id: "competitive", label: "Competitiveness" }
];

const week10Activities = [
  // 1
  activity(
    "week-10-starter",
    "Welcome to Week 10",
    "Introduce why organisations invest in emerging technologies, and link Weeks 9, 10 and 11.",
    "Starter",
    [
      heading("week-10-starter-h", "Welcome to Week 10"),
      para(
        "week-10-starter-p1",
        "This week you explain why organisations invest in emerging technologies. You have already met technologies such as Artificial Intelligence (AI), cloud computing and the Internet of Things (IoT). Now the question is different: why would an organisation spend money and time on them?"
      ),
      callout(
        "week-10-starter-c",
        "Weeks 9, 10 and 11",
        "Week 9 looked at what businesses want. Week 10 asks why they invest to get it. Week 11 looks at the benefits and how they are measured. Today the focus is the reason behind the decision."
      ),
      para(
        "week-10-starter-p2",
        "You will look at four common reasons: productivity, efficiency, growth and competitiveness. You will use examples from shops, clinics, delivery firms, colleges, small businesses, factories and Pixel Forge Games."
      ),
      mc(
        "week-10-starter-q1",
        "What is the main focus of Week 10?",
        "Explaining why organisations invest in emerging technologies",
        [
          "Listing every feature of a new smartphone",
          "Calculating detailed profit and loss tables",
          "Repairing computer hardware"
        ],
        "Correct. This week is about the reasons organisations invest.",
        "Not quite. This week is about the reasons behind investment decisions, not technical features or advanced finance."
      ),
      mc(
        "week-10-starter-q2",
        "Which statement best describes how Weeks 9, 10 and 11 connect?",
        "Week 9 is what business wants, Week 10 is why it invests, Week 11 is benefits and measurement",
        [
          "Week 9 is benefits, Week 10 is hardware repair, Week 11 is what business wants",
          "All three weeks cover exactly the same task",
          "Week 10 is only about listing technology names"
        ],
        "Correct. Each week builds on the one before it.",
        "Not quite. Think of the order: what business wants, why it invests, then the benefits."
      )
    ],
    5
  ),
  // 2
  activity(
    "week-10-what-is-investment",
    "What does investment mean?",
    "Define investment as spending money, time or effort now for a future return.",
    "Teaching",
    [
      heading("week-10-what-is-investment-h", "What does investment mean?"),
      para(
        "week-10-what-is-investment-p1",
        "To invest means to spend money, time or effort now because you expect something useful in the future. The return might be more sales, faster work, happier customers or fewer mistakes."
      ),
      para(
        "week-10-what-is-investment-p2",
        "A bakery owner who buys a better oven is investing if the oven lets the bakery make more bread each morning. A college that trains lecturers to use a new learning platform is investing time as well as money."
      ),
      callout(
        "week-10-what-is-investment-c",
        "Key idea",
        "Investment has a purpose. The organisation can say what it hopes to get in return."
      ),
      mc(
        "week-10-what-is-investment-q1",
        "Which statement best defines investment?",
        "Spending money, time or effort now for a future return",
        [
          "Spending money with no plan or purpose",
          "Saving every pound and never buying anything",
          "Buying something only because it is popular"
        ],
        "Correct. Investment looks ahead to a useful return.",
        "Not quite. Investment has a purpose and a hoped-for return, not random spending."
      ),
      mc(
        "week-10-what-is-investment-q2",
        "A college trains staff to use a new online learning platform. Why is this an investment?",
        "It uses time and money now in the hope of better teaching and easier work later",
        [
          "It means the college has stopped teaching",
          "It is only a cost with no possible return",
          "It guarantees every student will pass"
        ],
        "Correct. Training takes time now for a future improvement.",
        "Not quite. The college hopes for a return, but nobody can guarantee results."
      )
    ],
    5
  ),
  // 3
  activity(
    "week-10-why-spend",
    "Why spend on emerging technology?",
    "Explain that organisations invest because they want to solve problems or reach goals.",
    "Teaching",
    [
      heading("week-10-why-spend-h", "Why spend on emerging technology?"),
      para(
        "week-10-why-spend-p1",
        "Organisations do not usually invest in technology just because it sounds exciting. They invest because they have a problem to solve or a goal to reach. A clinic may want shorter waiting times. A delivery firm may want fewer missed parcels. A shop may want to reach more customers online."
      ),
      para(
        "week-10-why-spend-p2",
        "Emerging technologies are new or developing tools such as AI, cloud computing, IoT and Virtual Reality (VR). They can help with many goals, but only if the organisation first knows what it wants to achieve."
      ),
      mc(
        "week-10-why-spend-q1",
        "Which is the strongest reason for a healthcare clinic to invest in an online booking system?",
        "Patients are waiting too long on the phone and the clinic wants faster, easier booking",
        [
          "Other clinics have a new logo",
          "The manager likes new gadgets",
          "The technology was in the news this week"
        ],
        "Correct. A clear problem and goal make a strong reason.",
        "Not quite. A strong reason links to a real need, not fashion or curiosity."
      ),
      mc(
        "week-10-why-spend-q2",
        "Why should an organisation know its goal before choosing a technology?",
        "So the technology it picks actually helps with the problem it wants to solve",
        [
          "So it can avoid ever changing anything",
          "Because technology never helps any organisation",
          "So it can buy the most expensive option"
        ],
        "Correct. The goal should guide the choice of technology.",
        "Not quite. The goal comes first so the choice of technology makes sense."
      )
    ],
    5
  ),
  // 4
  activity(
    "week-10-purchase-vs-invest",
    "Purchase or investment?",
    "Classify examples as a simple purchase or a purposeful investment.",
    "Classification",
    [
      heading("week-10-purchase-vs-invest-h", "Purchase or investment?"),
      para(
        "week-10-purchase-vs-invest-p",
        "A purchase is simply buying something. An investment is a purchase or commitment made for a clear future return. The same item can be either, depending on the reason it is bought."
      ),
      classify(
        "week-10-purchase-vs-invest-q",
        "Sort each example as a Simple purchase or a Purposeful investment.",
        [
          { id: "purchase", label: "Simple purchase" },
          { id: "investment", label: "Purposeful investment" }
        ],
        [
          {
            id: "x1",
            text: "A manufacturer fits sensors to machines to predict faults and cut breakdowns",
            correctCategoryId: "investment"
          },
          {
            id: "x2",
            text: "An office buys a box of pens for the stationery cupboard",
            correctCategoryId: "purchase"
          },
          {
            id: "x3",
            text: "A delivery firm adopts route-planning software to cut late deliveries and fuel use",
            correctCategoryId: "investment"
          },
          {
            id: "x4",
            text: "A manager buys a gadget because a colleague has one, with no plan for it",
            correctCategoryId: "purchase"
          },
          {
            id: "x5",
            text: "A small shop sets up an online store to reach customers outside the town",
            correctCategoryId: "investment"
          }
        ],
        {
          correct:
            "Well sorted. An investment has a clear purpose and an expected future return. A purchase has no plan behind it.",
          incorrect:
            "Not quite. Ask whether the organisation is buying with a clear purpose and expected return, or simply buying."
        }
      )
    ],
    6
  ),
  // 5
  activity(
    "week-10-consider-needs",
    "What organisations consider before investing",
    "Outline costs, training, maintenance, implementation time and expected improvements.",
    "Teaching",
    [
      heading("week-10-consider-needs-h", "What organisations consider before investing"),
      para(
        "week-10-consider-needs-p1",
        "Before investing, organisations think about more than the price tag. They usually consider five simple things."
      ),
      para(
        "week-10-consider-needs-p2",
        "1. Costs: the price of equipment or software and any ongoing fees. 2. Training: staff may need time to learn new tools. 3. Maintenance: updates, repairs and support. 4. Implementation time: how long it takes to set up and start using. 5. Expected improvements: what should get better, such as speed, quality or sales."
      ),
      callout(
        "week-10-consider-needs-c",
        "Keep it simple",
        "At Level 2 you do not need advanced finance. You do need to show that an investment decision looks at costs and the improvement expected."
      ),
      mc(
        "week-10-consider-needs-q1",
        "A small factory is thinking about buying a robotic arm. Which is an example of a training consideration?",
        "Operators will need time to learn how to run and check the robot safely",
        [
          "The robot arm is a grey colour",
          "The factory sells its products in boxes",
          "The robot will be delivered on a Tuesday"
        ],
        "Correct. Staff training is a real cost in time and effort.",
        "Not quite. Training is about staff learning to use the technology."
      ),
      mc(
        "week-10-consider-needs-q2",
        "Which question looks at expected improvements?",
        "How much faster should orders be packed once the system is running?",
        [
          "Who designed the packaging for the system?",
          "What is the name of the supplier's sales manager?",
          "Which colour is the system's login screen?"
        ],
        "Correct. Expected improvements describe what should get better.",
        "Not quite. Expected improvements are about the change in speed, quality or sales."
      ),
      mc(
        "week-10-consider-needs-q3",
        "A school buys new tablets but forgets to plan for repairs and software updates. Which consideration did it miss?",
        "Maintenance",
        ["Implementation time", "Expected improvements", "Brand colour"],
        "Correct. Repairs and updates are maintenance costs.",
        "Not quite. Repairs and updates fall under maintenance."
      )
    ],
    6
  ),
  // 6
  activity(
    "week-10-productivity-meaning",
    "What is productivity?",
    "Define productivity as how much work or output is produced in a given time.",
    "Teaching",
    [
      heading("week-10-productivity-meaning-h", "What is productivity?"),
      para(
        "week-10-productivity-meaning-p1",
        "Productivity means how much useful work an organisation or person gets done in a set amount of time. If a team can process 100 orders a day and then 150 orders a day with the same staff, productivity has gone up."
      ),
      para(
        "week-10-productivity-meaning-p2",
        "Organisations often invest in emerging technologies to raise productivity, because they can then do more with the people and time they already have."
      ),
      mc(
        "week-10-productivity-meaning-q1",
        "Which best describes productivity?",
        "How much useful work is produced in a given time",
        [
          "How many people work in one office",
          "How much money a company has in its bank",
          "How colourful a company logo looks"
        ],
        "Correct. Productivity is about output over time.",
        "Not quite. Productivity measures how much useful work is done in a set time."
      ),
      mc(
        "week-10-productivity-meaning-q2",
        "A call centre handles 80 calls per agent each day, then 110 after adding a new AI tool. What has changed?",
        "Productivity has increased",
        [
          "Productivity has fallen",
          "Nothing has changed",
          "Only the office size has changed"
        ],
        "Correct. More calls handled with the same staff means higher productivity.",
        "Not quite. The same agents now handle more calls, so productivity has risen."
      )
    ],
    5
  ),
  // 7
  activity(
    "week-10-productivity-more-work",
    "Doing more work in the same time",
    "Apply the idea that technology can raise output without needing extra staff.",
    "Application",
    [
      heading("week-10-productivity-more-work-h", "Doing more work in the same time"),
      para(
        "week-10-productivity-more-work-p",
        "A higher output can be a reason to invest. For example, a college marking team might use online quizzes that mark themselves, so tutors can support more learners in the same week."
      ),
      mc(
        "week-10-productivity-more-work-q1",
        "Which example best shows technology helping staff do more work in the same time?",
        "Online quizzes mark themselves, so tutors support more learners each week",
        [
          "Staff take longer breaks because the office is new",
          "A tool is installed but nobody is trained to use it",
          "The office buys more chairs for visitors"
        ],
        "Correct. Staff time is freed up and total output rises.",
        "Not quite. Look for an example where the same people achieve more."
      ),
      short(
        "week-10-productivity-more-work-q2",
        "Choose an organisation, such as a clinic, a shop or a college. Explain how one emerging technology could help staff do more work in the same time.",
        "A satisfactory answer names an organisation and a technology, then explains how output or work completed could increase without extra staff. Write at least 200 characters."
      )
    ],
    7
  ),
  // 8
  activity(
    "week-10-productivity-reduce-manual",
    "Reducing manual tasks",
    "Explain how removing repetitive manual work frees people for more valuable tasks.",
    "Teaching",
    [
      heading("week-10-productivity-reduce-manual-h", "Reducing manual tasks"),
      para(
        "week-10-productivity-reduce-manual-p1",
        "A manual task is a job done by hand that is often repetitive, such as typing the same details into a spreadsheet or counting stock on shelves."
      ),
      para(
        "week-10-productivity-reduce-manual-p2",
        "Technology can take over some of these tasks. A warehouse using IoT sensors can track stock automatically. Staff then spend their time on customer service or solving problems, which are tasks where people add the most value."
      ),
      mc(
        "week-10-productivity-reduce-manual-q1",
        "Why might a business invest in technology to reduce manual tasks?",
        "So staff can spend more time on valuable work such as helping customers",
        [
          "So that no staff are ever needed again",
          "So that work becomes slower and more careful",
          "So that customers have to do the work"
        ],
        "Correct. Freeing people from repetitive work lets them focus on higher-value tasks.",
        "Not quite. The aim is to free staff for more useful work, not to slow things down."
      ),
      mc(
        "week-10-productivity-reduce-manual-q2",
        "Which is a manual task that technology could reduce?",
        "Counting stock on shelves by hand every evening",
        [
          "Designing a new product idea",
          "Listening to a customer's complaint with care",
          "Deciding the company's long-term goals"
        ],
        "Correct. Repetitive counting is a good candidate for automation.",
        "Not quite. Creative and caring tasks are harder to automate than repeated counting."
      )
    ],
    5
  ),
  // 9
  activity(
    "week-10-productivity-automation",
    "Automation and higher output",
    "Show that automation can raise output, not only reduce costs.",
    "Teaching",
    [
      heading("week-10-productivity-automation-h", "Automation and higher output"),
      para(
        "week-10-productivity-automation-p1",
        "Automation means technology does a task with little or no human effort. Examples include AI that sorts customer emails, robotics on a factory line, cloud systems that process orders and automated warehouse systems."
      ),
      para(
        "week-10-productivity-automation-p2",
        "Many people think automation is only about cutting costs. Often the bigger reason is higher output. A robot that never needs a break can help a factory produce more units each shift, and an AI tool can sort in minutes what once took hours."
      ),
      callout(
        "week-10-productivity-automation-c",
        "Output and cost",
        "Automation can reduce costs, but it can also increase how much an organisation produces. Both can be reasons to invest."
      ),
      mc(
        "week-10-productivity-automation-q1",
        "A manufacturer adds robotic arms and produces 30 per cent more units each shift. Which reason for investing does this show most clearly?",
        "Higher output",
        [
          "Lower rent",
          "A new company logo",
          "Reduced office heating"
        ],
        "Correct. The investment increased how much was produced.",
        "Not quite. The main change here is more units produced per shift."
      ),
      mc(
        "week-10-productivity-automation-q2",
        "Which statement about automation is most accurate?",
        "It can raise output as well as help reduce costs",
        [
          "It only ever reduces costs",
          "It never changes how much work gets done",
          "It always removes the need for people"
        ],
        "Correct. Automation can increase output and cut costs.",
        "Not quite. Automation has more than one possible benefit and does not always remove people."
      )
    ],
    6
  ),
  // 10
  activity(
    "week-10-efficiency-meaning",
    "What is efficiency?",
    "Define efficiency as achieving results with less waste of time, money or materials.",
    "Teaching",
    [
      heading("week-10-efficiency-meaning-h", "What is efficiency?"),
      para(
        "week-10-efficiency-meaning-p1",
        "Efficiency means getting a result while wasting as little time, money, energy or material as possible. An efficient process reaches the goal without unnecessary steps or cost."
      ),
      para(
        "week-10-efficiency-meaning-p2",
        "Imagine two delivery drivers who both deliver 20 parcels. One drives a smart route and uses less fuel. The other takes a longer route. Both completed the work, but the first driver was more efficient."
      ),
      mc(
        "week-10-efficiency-meaning-q1",
        "Which best describes efficiency?",
        "Reaching a result with less waste of time, money or materials",
        [
          "Doing as much as possible whatever the waste",
          "Spending as much as possible on new tools",
          "Making a process longer to be careful"
        ],
        "Correct. Efficiency is about using resources well.",
        "Not quite. Efficiency is about reducing waste while reaching the result."
      ),
      mc(
        "week-10-efficiency-meaning-q2",
        "Two clinics treat the same number of patients. One uses fewer staff hours because its booking system avoids double bookings. Which is more efficient?",
        "The clinic using fewer staff hours for the same result",
        [
          "The clinic using more staff hours",
          "They are the same because the number of patients matches",
          "Neither, because clinics cannot be efficient"
        ],
        "Correct. Same result with fewer resources is more efficient.",
        "Not quite. Efficiency compares the resources used to reach the same result."
      )
    ],
    5
  ),
  // 11
  activity(
    "week-10-efficiency-waste",
    "Reducing waste, errors and delays",
    "Apply efficiency to examples of waste, errors and delays.",
    "Application",
    [
      heading("week-10-efficiency-waste-h", "Reducing waste, errors and delays"),
      para(
        "week-10-efficiency-waste-p1",
        "Waste can be wasted time, wasted materials or repeated work caused by mistakes. A manufacturer with sensors on its machines can spot a fault early and avoid scrapping a whole batch of products."
      ),
      para(
        "week-10-efficiency-waste-p2",
        "Delays are also a kind of waste. If orders wait in a queue because staff type details by hand, an automated system could remove the delay."
      ),
      mc(
        "week-10-efficiency-waste-q1",
        "A food manufacturer uses IoT sensors to spot a faulty oven early. Which efficiency gain is most likely?",
        "Less food wasted because faults are found before a whole batch is spoiled",
        [
          "More paperwork for every batch",
          "Slower production on purpose",
          "A guarantee that the oven never breaks"
        ],
        "Correct. Early warnings reduce wasted materials.",
        "Not quite. Sensors help spot problems early, which reduces waste, but they cannot guarantee zero faults."
      ),
      short(
        "week-10-efficiency-waste-q2",
        "Pick a small business, such as a cafe or a plumber. Explain how one emerging technology could help it waste less time, money or materials.",
        "A satisfactory answer names the business and technology, identifies a source of waste, errors or delays, and explains how the technology reduces it. Write at least 200 characters."
      )
    ],
    7
  ),
  // 12
  activity(
    "week-10-efficiency-processes",
    "Streamlining processes",
    "Explain how technology can simplify and speed up everyday business processes.",
    "Teaching",
    [
      heading("week-10-efficiency-processes-h", "Streamlining processes"),
      para(
        "week-10-efficiency-processes-p1",
        "A process is the series of steps used to complete a job. Streamlining means removing unnecessary steps so the job is quicker and smoother."
      ),
      para(
        "week-10-efficiency-processes-p2",
        "A hospital might replace paper forms with a digital record system held in the cloud. Doctors can then see patient information at once instead of waiting for files to be found. Pixel Forge Games might use cloud tools so artists and testers share files in one place, rather than emailing large files back and forth."
      ),
      mc(
        "week-10-efficiency-processes-q1",
        "What does streamlining a process mean?",
        "Removing unnecessary steps so the job is quicker and smoother",
        [
          "Adding extra approval steps to every task",
          "Stopping the process completely",
          "Making the process harder to follow"
        ],
        "Correct. Streamlining makes a process simpler.",
        "Not quite. Streamlining removes steps rather than adding them."
      ),
      mc(
        "week-10-efficiency-processes-q2",
        "Why might shared cloud files be a streamlined process for Pixel Forge Games?",
        "Everyone works from one up-to-date copy, so less time is lost sending and checking versions",
        [
          "Files are printed and posted to each person",
          "Each person keeps their own private copy and never updates it",
          "Cloud files can only be opened once"
        ],
        "Correct. One shared copy removes repeated steps.",
        "Not quite. The benefit is a single up-to-date version rather than many copies."
      )
    ],
    5
  ),
  // 13
  activity(
    "week-10-productivity-vs-efficiency",
    "Productivity or efficiency?",
    "Distinguish productivity (more output) from efficiency (less waste).",
    "Classification",
    [
      heading("week-10-productivity-vs-efficiency-h", "Productivity or efficiency?"),
      para(
        "week-10-productivity-vs-efficiency-p",
        "Productivity is about getting more output. Efficiency is about using fewer resources or wasting less to reach a result. They are linked, but they are not the same. Some changes improve both."
      ),
      classify(
        "week-10-productivity-vs-efficiency-q",
        "Sort each example by the main reason for the investment: Productivity, Efficiency or Both.",
        [
          { id: "productivity", label: "Productivity (more output)" },
          { id: "efficiency", label: "Efficiency (less waste)" },
          { id: "both", label: "Both" }
        ],
        [
          {
            id: "x1",
            text: "A factory adds robots so it can make 40 more products every shift",
            correctCategoryId: "productivity"
          },
          {
            id: "x2",
            text: "A delivery firm uses smart routing to cut fuel use for the same deliveries",
            correctCategoryId: "efficiency"
          },
          {
            id: "x3",
            text: "A retailer's automatic stock system saves staff hours and lets the same team serve more online orders",
            correctCategoryId: "both"
          },
          {
            id: "x4",
            text: "A bakery's new sensors reduce spoiled dough so fewer ingredients are thrown away",
            correctCategoryId: "efficiency"
          },
          {
            id: "x5",
            text: "A college uses AI marking support so each tutor can support more learners per week",
            correctCategoryId: "productivity"
          }
        ],
        {
          correct:
            "Well sorted. Productivity is about higher output, efficiency is about less waste, and some investments do both.",
          incorrect:
            "Not quite. Ask whether the main gain is more output, less waste, or both together."
        }
      )
    ],
    7
  ),
  // 14
  activity(
    "week-10-growth-markets",
    "Growth: reaching new markets",
    "Explain how technology helps organisations reach new markets.",
    "Teaching",
    [
      heading("week-10-growth-markets-h", "Growth: reaching new markets"),
      para(
        "week-10-growth-markets-p1",
        "Growth means an organisation becomes bigger, for example by selling more or serving more people. A market is a group of people who might buy a product or use a service."
      ),
      para(
        "week-10-growth-markets-p2",
        "Technology can open new markets. A local craft shop with an online store can sell to customers across the country. A language tutor offering online lessons can teach learners in other time zones."
      ),
      mc(
        "week-10-growth-markets-q1",
        "How could an online store help a local craft shop grow?",
        "It lets the shop sell to customers who live far from the town",
        [
          "It makes the shop's building bigger",
          "It stops customers finding the shop",
          "It means the shop no longer needs any products"
        ],
        "Correct. An online store opens a wider market.",
        "Not quite. The key benefit is reaching customers beyond the local area."
      ),
      mc(
        "week-10-growth-markets-q2",
        "What is a market in this context?",
        "A group of people who might buy a product or use a service",
        [
          "Only a shop building with a market stall",
          "A list of staff who work in sales",
          "The price of a company's shares"
        ],
        "Correct. A market is a group of potential customers.",
        "Not quite. In business, a market means the people who might buy."
      )
    ],
    5
  ),
  // 15
  activity(
    "week-10-growth-customers",
    "Growth: serving more customers",
    "Apply growth to serving more customers and improving the customer experience.",
    "Application",
    [
      heading("week-10-growth-customers-h", "Growth: serving more customers"),
      para(
        "week-10-growth-customers-p1",
        "Another way to grow is to serve more of the customers you already have, or to serve them better so they come back. An AI chatbot can answer simple questions at any hour, so a business can help more people without hiring a large night team."
      ),
      mc(
        "week-10-growth-customers-q1",
        "A shop adds a chatbot that answers common questions day and night. What growth reason does this support?",
        "Serving more customers and giving them a better experience",
        [
          "Closing the shop earlier each day",
          "Making customers wait longer for an answer",
          "Reducing the number of products"
        ],
        "Correct. Quick answers help more customers at any time.",
        "Not quite. The chatbot helps the shop serve more customers more quickly."
      ),
      short(
        "week-10-growth-customers-q2",
        "Choose an organisation such as a retail shop, a delivery firm or Pixel Forge Games. Explain how one emerging technology could help it serve more customers.",
        "A satisfactory answer names an organisation and technology, then explains how it helps serve more customers or improves their experience, linking this to growth. Write at least 200 characters."
      )
    ],
    7
  ),
  // 16
  activity(
    "week-10-growth-expand",
    "Growth: expanding what is offered",
    "Explain how technology lets organisations add new products, services or locations.",
    "Teaching",
    [
      heading("week-10-growth-expand-h", "Growth: expanding what is offered"),
      para(
        "week-10-growth-expand-p1",
        "Technology can also let an organisation offer something new. A gym could add online fitness classes. A college could offer remote courses. Pixel Forge Games could use cloud hosting to launch its game in new regions and add online multiplayer."
      ),
      para(
        "week-10-growth-expand-p2",
        "Offering new products or services can bring in new customers and spread risk, because the organisation no longer relies on one source of income."
      ),
      mc(
        "week-10-growth-expand-q1",
        "Which is an example of expanding what an organisation offers using technology?",
        "A gym adds online classes so people can join from home",
        [
          "A gym removes all of its equipment",
          "A gym closes on weekends only",
          "A gym changes its opening hours sign"
        ],
        "Correct. Online classes are a new service reaching new customers.",
        "Not quite. Look for a genuinely new product or service enabled by technology."
      ),
      mc(
        "week-10-growth-expand-q2",
        "Why can offering a new service support growth?",
        "It can attract new customers and reduce reliance on one income source",
        [
          "It always guarantees profit immediately",
          "It means existing customers must leave",
          "It removes the need for any planning"
        ],
        "Correct. New services can bring in extra customers and income.",
        "Not quite. Growth is possible, but nothing is guaranteed or automatic."
      )
    ],
    5
  ),
  // 17
  activity(
    "week-10-growth-scale",
    "Growth and scalability",
    "Explain scalability in accessible language using cloud, mobile, AI, social media and serverless examples.",
    "Teaching",
    [
      heading("week-10-growth-scale-h", "Growth and scalability"),
      para(
        "week-10-growth-scale-p1",
        "Scalability means being able to handle more demand without everything breaking or costing far more. Think of a restaurant that can add extra tables and staff on a busy night, then go back to normal."
      ),
      para(
        "week-10-growth-scale-p2",
        "Cloud computing lets a business rent more computing power when it is busy and use less when it is quiet. Mobile apps let a business reach customers on their phones. AI can answer thousands of simple questions at once. Social media can promote a product to a large audience. Serverless computing runs short tasks only when they are needed, so the team does not manage every server by hand."
      ),
      callout(
        "week-10-growth-scale-c",
        "Pixel Forge Games example",
        "When a new season starts, thousands of players log in at once. Cloud and serverless tools can add capacity for that busy time, so the studio can grow without the game slowing down."
      ),
      mc(
        "week-10-growth-scale-q1",
        "Which best describes scalability?",
        "Handling more demand without everything breaking or costing far more",
        [
          "Staying the same size forever",
          "Buying the smallest equipment available",
          "Closing a service when customers increase"
        ],
        "Correct. Scalable systems cope with growth.",
        "Not quite. Scalability is the ability to cope with rising demand."
      ),
      mc(
        "week-10-growth-scale-q2",
        "Why might a retailer use cloud computing before a big sale?",
        "It can add computing power for the busy period, then reduce it afterwards",
        [
          "It can stop all customers visiting the website",
          "It must buy permanent servers that sit unused most of the year",
          "It avoids needing a website at all"
        ],
        "Correct. Cloud capacity can flex up and down with demand.",
        "Not quite. Cloud's strength is adjusting capacity to match demand."
      ),
      mc(
        "week-10-growth-scale-q3",
        "Which example shows serverless computing supporting growth?",
        "A short task runs only when players claim a reward, even if thousands claim at once",
        [
          "A server is left running with nothing to do",
          "Staff manually process each reward on paper",
          "A task is switched off during busy periods"
        ],
        "Correct. Serverless runs tasks on demand and copes with spikes.",
        "Not quite. Serverless runs short tasks as events happen and can handle spikes."
      )
    ],
    7
  ),
  // 18
  activity(
    "week-10-competitive-meaning",
    "What does competitive mean?",
    "Define competitiveness and a competitive advantage.",
    "Teaching",
    [
      heading("week-10-competitive-meaning-h", "What does competitive mean?"),
      para(
        "week-10-competitive-meaning-p1",
        "Competitors are organisations that offer similar products or services to the same customers. Being competitive means an organisation can attract and keep customers when others are trying to do the same."
      ),
      para(
        "week-10-competitive-meaning-p2",
        "A competitive advantage is something that makes customers choose you. It might be lower prices, faster delivery, better service or a product that others do not offer."
      ),
      mc(
        "week-10-competitive-meaning-q1",
        "Which best describes a competitive advantage?",
        "Something that makes customers choose your organisation over others",
        [
          "A rule that stops customers leaving reviews",
          "A feature that no customer ever notices",
          "A building with a large car park"
        ],
        "Correct. A competitive advantage gives customers a reason to choose you.",
        "Not quite. It must be something customers value and that sets you apart."
      ),
      mc(
        "week-10-competitive-meaning-q2",
        "Two local pizza shops sell similar pizzas. One offers app ordering with live tracking. What could this become?",
        "A competitive advantage if customers value the easier ordering",
        [
          "A guaranteed loss of customers",
          "A reason for the other shop to close at once",
          "Something that has no effect on customers"
        ],
        "Correct. A better ordering experience may help the shop win customers.",
        "Not quite. App ordering may help, but only if customers value it."
      )
    ],
    5
  ),
  // 19
  activity(
    "week-10-competitive-expectations",
    "Meeting customer expectations",
    "Explain how rising customer expectations push organisations to invest.",
    "Teaching",
    [
      heading("week-10-competitive-expectations-h", "Meeting customer expectations"),
      para(
        "week-10-competitive-expectations-p1",
        "Customers get used to what the best organisations offer. If one shop offers same-day delivery and order tracking, customers may expect the same from every shop."
      ),
      para(
        "week-10-competitive-expectations-p2",
        "Organisations may therefore invest to keep up with what people expect, such as quick replies, mobile apps, easy online payments and reliable services. If they do not, customers may move to a competitor."
      ),
      mc(
        "week-10-competitive-expectations-q1",
        "Why might a delivery firm invest in parcel tracking?",
        "Customers now expect to see where their parcel is, and competitors already offer it",
        [
          "Tracking makes parcels travel faster by itself",
          "Customers never care where their parcel is",
          "It means the firm no longer needs drivers"
        ],
        "Correct. Customer expectations can push firms to invest.",
        "Not quite. The pressure comes from what customers expect and competitors provide."
      ),
      mc(
        "week-10-competitive-expectations-q2",
        "What could happen if a shop ignores rising customer expectations?",
        "Customers may choose competitors who meet those expectations",
        [
          "Customers will always stay loyal",
          "Competitors will stop trading",
          "Expectations will go back to what they were"
        ],
        "Correct. Unmet expectations can cost an organisation customers.",
        "Not quite. Customers often move to organisations that meet their expectations."
      )
    ],
    5
  ),
  // 20
  activity(
    "week-10-competitive-improve",
    "Improving products and services",
    "Apply technology as a way to improve what an organisation offers.",
    "Application",
    [
      heading("week-10-competitive-improve-h", "Improving products and services"),
      para(
        "week-10-competitive-improve-p",
        "Organisations can also invest to make their products or services better. A furniture shop might use Augmented Reality (AR) so customers can see a sofa in their own living room before buying. A clinic might use IoT devices to monitor patients at home."
      ),
      mc(
        "week-10-competitive-improve-q1",
        "A furniture shop adds an AR app to preview sofas at home. How does this improve its service?",
        "Customers can see how items look in their room, which helps them decide with confidence",
        [
          "Customers must visit the shop three times",
          "It removes all furniture from the shop",
          "It makes sofas cheaper automatically"
        ],
        "Correct. The AR preview improves the customer experience.",
        "Not quite. The benefit is a better buying experience for customers."
      ),
      short(
        "week-10-competitive-improve-q2",
        "Choose an organisation, such as a clinic, a college or a manufacturer. Explain how one emerging technology could improve its products or services and help it stay competitive.",
        "A satisfactory answer names an organisation and a technology, explains how the product or service improves, and links the improvement to competitiveness. Write at least 200 characters."
      )
    ],
    7
  ),
  // 21
  activity(
    "week-10-competitive-respond",
    "Competitive does not mean newest",
    "Show that the newest technology does not automatically make an organisation competitive.",
    "Knowledge check",
    [
      heading("week-10-competitive-respond-h", "Competitive does not mean newest"),
      para(
        "week-10-competitive-respond-p1",
        "Investing in the newest technology does not automatically make an organisation competitive. A technology only helps if it fits the organisation's needs, customers can see the benefit, and staff can use it well."
      ),
      para(
        "week-10-competitive-respond-p2",
        "A small bakery that buys an expensive robot but sells the same bread, with no extra customers, has not gained an advantage. A simple online ordering system that customers love may be a better choice."
      ),
      callout(
        "week-10-competitive-respond-c",
        "Remember",
        "Competitive investment responds to customers and rivals. It is not about owning the newest gadget."
      ),
      mc(
        "week-10-competitive-respond-q1",
        "Which statement is most accurate?",
        "The newest technology only helps if it fits the organisation's needs and customers",
        [
          "The newest technology always makes a business win",
          "Competitors do not matter when choosing technology",
          "The most expensive technology is always best"
        ],
        "Correct. Fit with needs matters more than being new.",
        "Not quite. Newness and high cost do not guarantee a competitive advantage."
      ),
      mc(
        "week-10-competitive-respond-q2",
        "A small bakery wants more local customers. Which investment is most likely to help?",
        "A simple online ordering and pickup system",
        [
          "A very expensive factory robot",
          "A VR headset for every baker",
          "A satellite for tracking flour"
        ],
        "Correct. The simple system matches the bakery's size and goal.",
        "Not quite. The bakery needs something suitable for its size and customers."
      ),
      mc(
        "week-10-competitive-respond-q3",
        "A rival launches a new app. What is the best way for an organisation to respond?",
        "Check what customers want, then decide whether a similar or different investment fits",
        [
          "Copy the rival immediately without thinking",
          "Ignore the app and everything customers say",
          "Spend the entire budget on the newest tool available"
        ],
        "Correct. A thoughtful response starts with customer needs.",
        "Not quite. Copying blindly or ignoring the market are both risky."
      )
    ],
    7
  ),
  // 22
  activity(
    "week-10-invest-decide-a",
    "Invest or not? Scenario A: Harbour View Stores",
    "Work through a retail scenario: identify the need, choose a technology and explain why to invest.",
    "Application",
    [
      heading("week-10-invest-decide-a-h", "Scenario A: Harbour View Stores"),
      para(
        "week-10-invest-decide-a-p1",
        "Harbour View Stores is a retail chain with 12 coastal shops. At busy times, staff spend hours counting stock by hand, and shelves are sometimes empty without anyone noticing. Customers have started to complain that popular items are out of stock."
      ),
      para(
        "week-10-invest-decide-a-p2",
        "Use a simple decision path: 1. Identify the need. 2. Select a suitable technology. 3. Explain why to invest. 4. Consider whether it is appropriate for the organisation."
      ),
      mc(
        "week-10-invest-decide-a-q1",
        "What is Harbour View Stores' main need?",
        "Better stock tracking so popular items are on shelves and staff spend less time counting",
        [
          "A new company logo",
          "More car parking spaces",
          "A staff social club"
        ],
        "Correct. The need is accurate, quick stock information.",
        "Not quite. Focus on the problem described: manual counting and empty shelves."
      ),
      mc(
        "week-10-invest-decide-a-q2",
        "Which technology best matches that need?",
        "IoT sensors or smart tags linked to a cloud stock system",
        [
          "A Virtual Reality headset for every customer",
          "A drone to fly around each shop",
          "A bigger social media advert"
        ],
        "Correct. Connected stock tracking directly addresses the problem.",
        "Not quite. Choose the technology that links to stock tracking."
      ),
      mc(
        "week-10-invest-decide-a-q3",
        "Which is the strongest explanation of why to invest?",
        "Automatic stock tracking saves staff time and helps keep popular items available, which can keep customers",
        [
          "Other shops are buying sensors so we must as well",
          "The sensors are the newest option on the market",
          "It will definitely double sales next month"
        ],
        "Correct. This links the technology to a clear need and a likely improvement.",
        "Not quite. A strong reason links to the need and a realistic improvement, not fashion or guarantees."
      ),
      mc(
        "week-10-invest-decide-a-q4",
        "Which appropriateness check would Harbour View Stores make?",
        "Whether the cost, staff training and set-up time are reasonable for 12 shops",
        [
          "Whether the technology has the most complicated name",
          "Whether the supplier's brochure uses bright colours",
          "Whether no staff would ever need to learn anything"
        ],
        "Correct. Cost, training and implementation time all affect whether it is appropriate.",
        "Not quite. Appropriateness looks at practical fit, such as cost, training and time."
      )
    ],
    9
  ),
  // 23
  activity(
    "week-10-invest-decide-b",
    "Invest or not? Scenario B: clinic and college",
    "Apply the decision path to healthcare and education examples, including when not to invest.",
    "Application",
    [
      heading("week-10-invest-decide-b-h", "Scenario B: clinic and college"),
      para(
        "week-10-invest-decide-b-p1",
        "Willow Lane Surgery has long phone queues each morning because patients can only book by phone. A nearby college, Eastfield College, is thinking about spending a large sum on VR headsets for every classroom, but most of its courses are business and maths."
      ),
      mc(
        "week-10-invest-decide-b-q1",
        "Which investment best fits Willow Lane Surgery's need?",
        "An online booking system patients can use on their phones",
        [
          "A robot to greet patients in the car park",
          "A VR headset for every receptionist",
          "A drone to deliver leaflets"
        ],
        "Correct. Online booking directly reduces phone queues.",
        "Not quite. Match the technology to the long phone queues."
      ),
      mc(
        "week-10-invest-decide-b-q2",
        "Why is the college's plan to buy VR headsets for every classroom questionable?",
        "It is expensive and may not fit courses that are mostly business and maths",
        [
          "VR can never be used in education",
          "Colleges are not allowed to buy technology",
          "Headsets are too cheap to be useful"
        ],
        "Correct. Even a strong technology can be a poor fit for a particular need.",
        "Not quite. VR can help in some subjects, but this plan may not suit these courses."
      ),
      short(
        "week-10-invest-decide-b-q3",
        "Explain one reason why the surgery should invest in online booking, and one reason why Eastfield College should think carefully before buying VR headsets for every classroom.",
        "A satisfactory answer gives a clear reason for the surgery (for example reducing queues and saving staff time) and a clear reason for caution at the college (for example cost, poor fit with courses, training). Write at least 200 characters."
      )
    ],
    9
  ),
  // 24
  activity(
    "week-10-invest-decide-c",
    "Invest or not? Scenario C: choosing the reason",
    "Classify reasons for investing across logistics, manufacturing and Pixel Forge Games, then judge appropriateness.",
    "Knowledge check",
    [
      heading("week-10-invest-decide-c-h", "Scenario C: choosing the reason"),
      para(
        "week-10-invest-decide-c-p",
        "Each investment decision usually has one main reason behind it. Read the examples and decide which of the four reasons from this week is the main one."
      ),
      classify(
        "week-10-invest-decide-c-q1",
        "Match each investment to its main reason.",
        REASON_CATEGORIES,
        [
          {
            id: "c1",
            text: "A manufacturer fits robots so each shift produces more units",
            correctCategoryId: "productivity"
          },
          {
            id: "c2",
            text: "A logistics firm adopts route-planning software to cut fuel and wasted mileage",
            correctCategoryId: "efficiency"
          },
          {
            id: "c3",
            text: "Pixel Forge Games uses cloud hosting so it can launch in new countries and handle more players",
            correctCategoryId: "growth"
          },
          {
            id: "c4",
            text: "A small shop adds app ordering because rival shops already offer it and customers expect it",
            correctCategoryId: "competitive"
          },
          {
            id: "c5",
            text: "A college uses AI marking support so tutors can handle more learners each week",
            correctCategoryId: "productivity"
          },
          {
            id: "c6",
            text: "A hospital moves from paper files to a cloud record system to cut delays in finding notes",
            correctCategoryId: "efficiency"
          }
        ],
        {
          correct:
            "Well matched. Each decision has a main reason: more output, less waste, getting bigger, or keeping up with rivals and customers.",
          incorrect:
            "Not quite. Ask what the organisation mainly wants: more output, less waste, a bigger reach, or to keep up with rivals."
        }
      ),
      mc(
        "week-10-invest-decide-c-q2",
        "A small manufacturer is offered a very advanced robotic system that costs far more than the factory's annual budget allows. What is the best response?",
        "Compare it with simpler options that fit the budget and the real need",
        [
          "Buy it anyway because it is the most advanced",
          "Reject all technology forever",
          "Ask rivals to choose for the factory"
        ],
        "Correct. Appropriate investment fits both the need and the budget.",
        "Not quite. The most advanced or expensive option is not always the best fit."
      ),
      mc(
        "week-10-invest-decide-c-q3",
        "Which is the weakest reason to invest in a technology?",
        "It is new and popular, but we have not decided what problem it would solve",
        [
          "It should cut delays that customers complain about",
          "It should let us serve more customers without extra staff",
          "It should help us keep up with services rivals already offer"
        ],
        "Correct. Without a clear need, the reason is weak.",
        "Not quite. The weakest reason is the one with no link to a real need."
      )
    ],
    10
  ),
  // 25
  activity(
    "week-10-reflection",
    "Reflection: why should an organisation invest?",
    "Practise explaining why an organisation should invest in a technology linked to a specific need.",
    "Reflection",
    [
      heading("week-10-reflection-h", "Reflection: why should an organisation invest?"),
      para(
        "week-10-reflection-p1",
        "This is formative practice and summative-style preparation. It is not official assignment evidence. You will practise a clear explanation with reason and technology. Do not copy anything from this course as a finished answer. Use your own words."
      ),
      para(
        "week-10-reflection-p2",
        "Scenario for practice: Harbour View Stores is a retail chain with 12 coastal shops. It wants to improve how it works, reach more customers and stay ahead of rivals. You may use Harbour View Stores or choose another organisation you know."
      ),
      reflection(
        "week-10-reflection-q",
        "Choose one organisation and one emerging technology. State a specific business need. Explain why the organisation should invest in that technology, linking your reasons to productivity, efficiency, growth or competitiveness. Say what the organisation should consider before investing, and why the newest or most expensive option may not be the best choice.",
        500,
        "Sentence starters: The organisation I chose is... Its business need is... The technology I chose is... The organisation should invest because... This links to productivity, efficiency, growth or competitiveness because... Before investing it should consider... The newest or most expensive option might not be best because... Write at least 500 characters. Paste is disabled."
      )
    ],
    14
  )
];

const activityIds = week10Activities.map((item) => item.id);

const activitiesPath = path.join(ROOT, "activities.json");
const existing = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const withoutWeek10 = existing.filter((item) => !String(item.id || "").startsWith("week-10-"));
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek10, ...week10Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-10-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-10-session",
    "0.1.0",
    {
      title: "Week 10 session",
      kind: "session",
      summary:
        "One 1.5-hour session on why organisations invest in emerging technologies, productivity, efficiency, growth and competitiveness.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-10", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-10");
weeks.push(
  envelope(
    "lp.content.week",
    "week-10",
    "0.1.0",
    {
      teachingWeek: 10,
      title: "Why Organisations Invest in Emerging Technologies",
      status: "planned",
      professionalPractice: "Explain why organisations invest in emerging technologies",
      route: "week-10/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-10-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-10")) curriculum.relationships.weeks.push("week-10");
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
for (const act of week10Activities) {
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
