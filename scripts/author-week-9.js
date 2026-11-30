#!/usr/bin/env node
"use strict";

/**
 * Author Week 9: Business objectives and how emerging technologies support them.
 * Regenerates week-9 activities, session, week row and package.json.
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

/**
 * Single-choice helper that places the correct answer at a chosen position
 * (a, b, c or d) so the correct option varies across the week.
 */
function scv(id, prompt, correctText, distractors, correctOptionId, correct, incorrect) {
  const options = distractors.slice();
  options.splice(correctOptionId.charCodeAt(0) - 97, 0, correctText);
  return sc(id, prompt, options, correctOptionId, correct, incorrect);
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

const week9Activities = [
  // ---------------------------------------------------------------------------
  // Section 1: Understanding business objectives
  // ---------------------------------------------------------------------------
  activity(
    "week-9-starter",
    "Welcome to Week 9",
    "Introduce business objectives and link them to the Week 8 uses of technology.",
    "Starter",
    [
      heading("week-9-starter-h", "Welcome to Week 9"),
      para(
        "week-9-starter-p1",
        "In Week 8 you explained personal and business uses of emerging technologies. This week you ask a different question: why does an organisation use a technology at all?"
      ),
      para(
        "week-9-starter-p2",
        "The answer is a business objective. An objective is the goal an organisation wants to reach, such as serving customers faster or reaching more people. Emerging technologies such as Artificial Intelligence (AI), the Internet of Things (IoT), cloud computing and 5G (fifth generation mobile networks) are tools that can help an organisation get there."
      ),
      callout(
        "week-9-starter-c",
        "Week 8 versus Week 9",
        "Week 8 explained what technologies are used for. Week 9 starts from the organisation's goal and then asks which technology could support it. The goal comes first and the technology comes second."
      ),
      scv(
        "week-9-starter-q1",
        "What is the main focus of Week 9?",
        "Understanding business objectives and how emerging technologies can support them",
        [
          "Memorising the technical specification of every device",
          "Choosing the newest technology before knowing what the business needs",
          "Writing a full financial plan with costs and profits"
        ],
        "b",
        "Correct. Week 9 links organisational goals to technologies that could help achieve them, building on how you explained business uses in Week 8.",
        "Not quite. This week starts with what the organisation wants to achieve, not with device specifications or costs."
      ),
      scv(
        "week-9-starter-q2",
        "Which statement best shows the difference between Week 8 and Week 9?",
        "Week 8 explained how technologies are used; Week 9 explains the objective that a technology is chosen to support",
        [
          "Week 8 was about objectives; Week 9 is only about personal hobbies",
          "There is no difference because both weeks list technology names only",
          "Week 9 removes the need to think about customers"
        ],
        "c",
        "Correct. Uses describe what a technology does. Objectives explain why an organisation wants it.",
        "Not quite. Week 8 focused on uses; Week 9 adds the organisational goal behind the choice."
      )
    ],
    5
  ),
  activity(
    "week-9-what-is-objective",
    "What is a business objective?",
    "Define a business objective in simple terms and look at realistic examples.",
    "Teaching",
    [
      heading("week-9-what-is-objective-h", "What is a business objective?"),
      para(
        "week-9-what-is-objective-p1",
        "A business objective is a clear goal that an organisation wants to achieve. Good objectives say what the organisation wants to change and, where possible, by how much and by when."
      ),
      para(
        "week-9-what-is-objective-p2",
        "Examples: increase online sales by 10 per cent in six months; answer customer questions within two hours; reduce delivery mistakes by half this year; make sure every member of staff can find shared files in under a minute."
      ),
      callout(
        "week-9-what-is-objective-c",
        "Spot the pattern",
        "A useful objective describes a result the organisation wants. It does not describe a gadget or a piece of software. 'Buy a chatbot' is an action. 'Reduce waiting times' is an objective."
      ),
      scv(
        "week-9-what-is-objective-q1",
        "Which of these is a business objective?",
        "Increase the number of customers who order from the website by 15 per cent this year",
        [
          "Buy twenty new tablet computers",
          "Install a new video calling tool",
          "Hire a graphic designer for next week"
        ],
        "a",
        "Correct. It states a result the organisation wants, with a measure and a time frame.",
        "Not quite. The other options are actions or purchases. An objective states the result the organisation wants to reach."
      ),
      scv(
        "week-9-what-is-objective-q2",
        "Which objective is clearer and easier to check?",
        "Reply to every customer email within four hours by the end of the term",
        [
          "Be a better company",
          "Use more technology",
          "Make customers happy at some point"
        ],
        "a",
        "Correct. It says what will change, how it can be measured and when.",
        "Not quite. Vague goals are hard to measure. A clear objective names the result, the measure and the time."
      )
    ],
    5
  ),
  activity(
    "week-9-why-objectives",
    "Why businesses need objectives",
    "Explain why organisations set objectives before choosing technology.",
    "Teaching",
    [
      heading("week-9-why-objectives-h", "Why businesses need objectives"),
      para(
        "week-9-why-objectives-p1",
        "Without objectives, a business does not know what it is trying to achieve. Objectives give everyone the same direction, help managers decide where to spend time and money, and make it possible to check later whether things improved."
      ),
      para(
        "week-9-why-objectives-p2",
        "Objectives also stop organisations buying technology just because it is fashionable. If Pixel Forge Games wants to reduce the time players wait for support, that objective helps the team judge whether a new tool is actually useful."
      ),
      sc(
        "week-9-why-objectives-q1",
        "Which is the best reason for a business to set an objective before choosing technology?",
        [
          "It helps the business choose tools that fit a real goal",
          "It guarantees every new technology will succeed",
          "It means the business never needs to ask customers anything",
          "It removes the need to measure results"
        ],
        "a",
        "Correct. Objectives help the organisation choose tools that fit a real goal.",
        "Not quite. Objectives give direction and a way to judge tools. They do not guarantee success or replace measuring results."
      ),
      scv(
        "week-9-why-objectives-q2",
        "Harbour View Stores sets the objective 'increase repeat customers by 20 per cent this year'. How does this help the team?",
        "Staff can judge whether ideas, such as a loyalty app, are likely to bring customers back",
        [
          "Staff no longer need to talk to customers",
          "The shop can stop checking its sales figures",
          "Any new technology will automatically be chosen"
        ],
        "c",
        "Correct. A clear objective gives a test for ideas and a way to check progress.",
        "Not quite. The objective is a guide for decisions and measurement, not a replacement for either."
      ),
      scv(
        "week-9-why-objectives-q3",
        "Which result shows that a clear objective is being used well?",
        "The team can compare figures before and after a change to see if the objective was met",
        [
          "The team buys a tool and never looks at results",
          "Each department follows a different, unwritten goal",
          "The objective changes every day without explanation"
        ],
        "b",
        "Correct. Measuring progress against the objective shows whether the change worked.",
        "Not quite. A clear objective is shared and can be checked against evidence."
      )
    ],
    5
  ),
  activity(
    "week-9-problem-objective-solution",
    "Problem, objective and solution",
    "Separate a problem, an objective and a solution. Technology is a solution, not the objective.",
    "Classification",
    [
      heading("week-9-problem-objective-solution-h", "Problem, objective and solution"),
      para(
        "week-9-problem-objective-solution-p1",
        "These three words are often mixed up. A problem is what is going wrong. An objective is the result the organisation wants. A solution is the action or tool used to reach that result."
      ),
      callout(
        "week-9-problem-objective-solution-c",
        "Worked example",
        "Problem: customers are waiting too long for answers. Objective: reduce waiting times. Solution: an Artificial Intelligence (AI) chatbot that answers common questions at once. The chatbot is the solution. It is not the objective."
      ),
      para(
        "week-9-problem-objective-solution-p2",
        "Why does this matter? If you treat technology as the objective, you may buy a tool that does not fix the real problem. Start with the problem, set the objective, and only then choose a solution."
      ),
      classify(
        "week-9-problem-objective-solution-q1",
        "Sort each statement as a Problem, an Objective or a Solution.",
        [
          { id: "problem", label: "Problem" },
          { id: "objective", label: "Objective" },
          { id: "solution", label: "Solution" }
        ],
        [
          {
            id: "x1",
            text: "Customers wait too long for replies to their questions",
            correctCategoryId: "problem"
          },
          {
            id: "x2",
            text: "Reduce the average reply time to under two minutes",
            correctCategoryId: "objective"
          },
          {
            id: "x3",
            text: "Introduce an AI chatbot to answer common questions",
            correctCategoryId: "solution"
          },
          {
            id: "x4",
            text: "Staff cannot find the latest version of shared design files",
            correctCategoryId: "problem"
          },
          {
            id: "x5",
            text: "Make sure staff can find the current file within one minute",
            correctCategoryId: "objective"
          },
          {
            id: "x6",
            text: "Store project files in a cloud platform that all staff can open",
            correctCategoryId: "solution"
          }
        ],
        {
          correct:
            "Well sorted. A problem says what is wrong, an objective says what result is wanted, and a solution says how it will be achieved.",
          incorrect:
            "Not quite. Ask: is this what is going wrong (problem), the result wanted (objective), or the action or tool used (solution)?"
        }
      ),
      scv(
        "week-9-problem-objective-solution-q2",
        "Which statement is correct?",
        "Technology is a solution that supports an objective; it is not the objective itself",
        [
          "The objective of every business is to buy the newest technology",
          "A solution and a problem mean the same thing",
          "An objective should always name a specific product"
        ],
        "d",
        "Correct. The objective is the result wanted. Technology is one possible way to get there.",
        "Not quite. Technology is a solution. The objective describes the result the organisation wants."
      )
    ],
    8
  ),

  // ---------------------------------------------------------------------------
  // Section 2: Marketing and reaching customers
  // ---------------------------------------------------------------------------
  activity(
    "week-9-marketing-reach",
    "Marketing: reaching new customers",
    "Explain reaching new customers as a business objective and how it can be measured.",
    "Teaching",
    [
      heading("week-9-marketing-reach-h", "Marketing: reaching new customers"),
      para(
        "week-9-marketing-reach-p1",
        "Many businesses need to reach new customers: people who have never bought from them or who do not yet know they exist. An objective might be 'gain 500 new customers in three months'."
      ),
      para(
        "week-9-marketing-reach-p2",
        "Reach can be measured by counting new website visitors, new followers, first-time buyers or new app downloads. Pixel Forge Games, for example, wants players who have never heard of its games to find them."
      ),
      scv(
        "week-9-marketing-reach-q1",
        "Which objective is about reaching new customers?",
        "Gain 500 first-time buyers within three months",
        [
          "Answer support emails faster",
          "Keep staff files in one place",
          "Reduce delivery mistakes"
        ],
        "a",
        "Correct. First-time buyers are new customers.",
        "Not quite. The other objectives are about customer service, collaboration or delivery, not reaching new people."
      ),
      scv(
        "week-9-marketing-reach-q2",
        "Which figure would best show that a business is reaching new customers?",
        "The number of first-time visitors to its website",
        [
          "The number of staff holidays booked",
          "The number of printers in the office",
          "The number of old emails in a folder"
        ],
        "b",
        "Correct. First-time visitors show that more new people are finding the business.",
        "Not quite. Choose a measure that counts new people finding or buying from the business."
      )
    ],
    5
  ),
  activity(
    "week-9-marketing-promote",
    "Marketing: promoting products and services",
    "Explain promotion as an objective and separate it from reaching new customers.",
    "Teaching",
    [
      heading("week-9-marketing-promote-h", "Marketing: promoting products and services"),
      para(
        "week-9-marketing-promote-p1",
        "Promotion means telling people about a particular product or service and giving them a reason to choose it. Examples include trailers, special offers, newsletters and events."
      ),
      para(
        "week-9-marketing-promote-p2",
        "Reaching new customers is about who sees the business. Promotion is about what they see and whether it makes them interested. An objective could be 'sell 2,000 copies of the new game in its launch month'."
      ),
      callout(
        "week-9-marketing-promote-c",
        "Link to Week 8",
        "In Week 8 you saw social media used for marketing. This week the question is: which marketing objective is the social media campaign supporting?"
      ),
      scv(
        "week-9-marketing-promote-q1",
        "Which objective is mainly about promoting a product?",
        "Sell 2,000 copies of the new game in its launch month",
        [
          "Make remote staff feel less isolated",
          "Find out why deliveries arrive late",
          "Store customer records securely"
        ],
        "c",
        "Correct. It focuses on interest in, and sales of, one product.",
        "Not quite. The other options are about staff wellbeing, delivery or security rather than promoting a product."
      ),
      scv(
        "week-9-marketing-promote-q2",
        "What is the difference between reaching new customers and promoting a product?",
        "Reaching is about getting in front of new people; promotion is about making a product attractive to them",
        [
          "They are exactly the same objective",
          "Reaching means lowering prices; promotion means printing leaflets",
          "Promotion only happens after a customer has left"
        ],
        "a",
        "Correct. Reach is about who sees the business. Promotion is about the message and the product.",
        "Not quite. Reach and promotion work together, but they focus on different things."
      )
    ],
    5
  ),
  activity(
    "week-9-marketing-personalise",
    "Marketing: personalised messages",
    "Explain personalised marketing and the need to use customer data responsibly.",
    "Application",
    [
      heading("week-9-marketing-personalise-h", "Marketing: personalised messages"),
      para(
        "week-9-marketing-personalise-p1",
        "Personalised marketing means sending offers and messages that suit an individual customer, for example suggesting a strategy game to a player who often buys strategy games."
      ),
      para(
        "week-9-marketing-personalise-p2",
        "Personalisation uses customer data, so the business must collect it fairly, store it securely and follow the law, including the UK General Data Protection Regulation (UK GDPR). Customers should be able to understand and control how their data is used."
      ),
      scv(
        "week-9-marketing-personalise-q1",
        "Which example is personalised marketing?",
        "A shop emails a customer a discount on running shoes after they bought running socks",
        [
          "A shop sends the same advert to every person in the country",
          "A shop changes its opening hours for everyone",
          "A shop repaints its front door"
        ],
        "b",
        "Correct. The message is chosen to suit what that customer has shown an interest in.",
        "Not quite. Personalised marketing is tailored to the individual rather than sent identically to everyone."
      ),
      scv(
        "week-9-marketing-personalise-q2",
        "What should a business do when using customer data for personalised marketing?",
        "Collect only what it needs, store it securely and be open about how it is used",
        [
          "Collect as much data as possible without telling anyone",
          "Share the data freely with any company that asks",
          "Keep the data on an unlocked shared computer"
        ],
        "a",
        "Correct. Responsible handling protects customers and keeps trust.",
        "Not quite. Customer data must be collected fairly, protected and used in line with the law."
      ),
      short(
        "week-9-marketing-personalise-q3",
        "Pixel Forge Games wants to increase the number of players who try its new puzzle game. Describe one way it could personalise its marketing and say why this might work better than one message for everyone.",
        "A satisfactory answer describes a specific personalised message (for example a recommendation based on games a player already enjoys), explains why it is more relevant to that person, and may mention using data responsibly. Write at least 200 characters."
      )
    ],
    8
  ),
  activity(
    "week-9-marketing-tech",
    "Marketing technologies",
    "Match AI, social media, data analytics, AR and mobile apps to marketing objectives.",
    "Classification",
    [
      heading("week-9-marketing-tech-h", "Marketing technologies"),
      para(
        "week-9-marketing-tech-p1",
        "Emerging technologies can support marketing objectives in different ways. Artificial Intelligence (AI) can suggest products. Social media can reach large audiences. Data analytics studies which campaigns work. Augmented Reality (AR) lets customers preview a product. Mobile apps put offers on a customer's phone."
      ),
      para(
        "week-9-marketing-tech-p2",
        "Remember the order: set the marketing objective first, then choose the technology that supports it."
      ),
      classify(
        "week-9-marketing-tech-q1",
        "Match each marketing activity to the technology that best supports it.",
        [
          { id: "ai", label: "AI" },
          { id: "social", label: "Social media" },
          { id: "analytics", label: "Data analytics" },
          { id: "ar", label: "AR" },
          { id: "app", label: "Mobile app" }
        ],
        [
          {
            id: "m1",
            text: "Suggesting products to a shopper based on what they have browsed before",
            correctCategoryId: "ai"
          },
          {
            id: "m2",
            text: "Sharing short videos and inviting comments from followers",
            correctCategoryId: "social"
          },
          {
            id: "m3",
            text: "Studying which adverts led to the most sign-ups last month",
            correctCategoryId: "analytics"
          },
          {
            id: "m4",
            text: "Letting a customer preview a sofa in their own living room through a phone camera",
            correctCategoryId: "ar"
          },
          {
            id: "m5",
            text: "Sending a notification about a weekend sale to customers who installed the shop's app",
            correctCategoryId: "app"
          },
          {
            id: "m6",
            text: "Drafting product descriptions that staff then check and edit",
            correctCategoryId: "ai"
          }
        ],
        {
          correct:
            "Well matched. Each technology supports a different marketing job: suggest, share, measure, preview or notify.",
          incorrect:
            "Not quite. Think about the job being done: suggesting, sharing, measuring results, previewing a product or notifying customers."
        }
      ),
      scv(
        "week-9-marketing-tech-q2",
        "A shop wants to reduce returns because customers cannot judge how furniture will look at home. Which technology best supports that objective?",
        "AR, so customers can preview the furniture in their own room",
        [
          "Data analytics used only to count staff lunches",
          "A social media post about the shop's opening hours",
          "A chatbot that tells jokes"
        ],
        "a",
        "Correct. Previewing the product helps customers make a better choice and may reduce returns.",
        "Not quite. Match the technology to the objective: the customer needs to see the furniture in their own space."
      )
    ],
    8
  ),

  // ---------------------------------------------------------------------------
  // Section 3: Data collection and decision-making
  // ---------------------------------------------------------------------------
  activity(
    "week-9-data-why",
    "Why businesses collect data",
    "Explain why organisations collect data and how it supports their objectives.",
    "Teaching",
    [
      heading("week-9-data-why-h", "Why businesses collect data"),
      para(
        "week-9-data-why-p1",
        "Data is recorded information, such as sales figures, website visits, survey answers or support tickets. Businesses collect data so that decisions rest on evidence, not guesses."
      ),
      para(
        "week-9-data-why-p2",
        "Data helps a business understand customers, spot problems early, plan stock and staffing, and check whether an objective is being met. It must be collected fairly, kept secure and used only for sensible purposes."
      ),
      scv(
        "week-9-data-why-q1",
        "Why would a business collect data about website visits?",
        "To see which pages customers use and whether a marketing objective is being met",
        [
          "To make the website slower on purpose",
          "To avoid ever speaking to customers",
          "To replace the business's objectives"
        ],
        "b",
        "Correct. Data about visits shows what customers do and helps check progress towards an objective.",
        "Not quite. Data collection should support understanding customers and judging progress."
      ),
      scv(
        "week-9-data-why-q2",
        "Which statement shows responsible data collection?",
        "A shop collects only the details it needs, stores them securely and explains how they will be used",
        [
          "A shop collects every detail it can and shares it with anyone",
          "A shop keeps customer details on paper left on the counter",
          "A shop collects data and never tells customers why"
        ],
        "a",
        "Correct. Responsible collection is limited, secure and open.",
        "Not quite. Customers expect their data to be protected and used for a clear purpose."
      )
    ],
    5
  ),
  activity(
    "week-9-data-behaviour",
    "Data: understanding customer behaviour",
    "Explain how data shows what customers do and why they do it.",
    "Teaching",
    [
      heading("week-9-data-behaviour-h", "Data: understanding customer behaviour"),
      para(
        "week-9-data-behaviour-p1",
        "Customer behaviour means what customers do: which products they view, what they buy, when they leave a basket without paying, and how often they come back. For a game studio, it can mean which levels players finish and where they stop playing."
      ),
      para(
        "week-9-data-behaviour-p2",
        "Behaviour data shows what happened. To find out why, businesses often combine it with feedback such as surveys, reviews and support tickets."
      ),
      scv(
        "week-9-data-behaviour-q1",
        "Which is an example of customer behaviour data?",
        "The number of shoppers who add items to a basket but do not complete the purchase",
        [
          "The colour of the office carpet",
          "The number of chairs in the staff room",
          "The brand of the manager's laptop"
        ],
        "c",
        "Correct. Abandoned baskets show what customers did.",
        "Not quite. Behaviour data records what customers do when they use the business."
      ),
      scv(
        "week-9-data-behaviour-q2",
        "Pixel Forge Games notices that many players stop playing at level 4. What might the team do first?",
        "Look at level 4 data and player feedback to find out why players stop",
        [
          "Delete the game from every store",
          "Ignore the data because players can always come back",
          "Add more adverts to level 1 only"
        ],
        "a",
        "Correct. Combining the data with feedback helps the team understand the cause.",
        "Not quite. First find out why players stop, then decide what to change."
      ),
      scv(
        "week-9-data-behaviour-q3",
        "Why is customer feedback useful alongside behaviour data?",
        "Data shows what happened and feedback can help explain why",
        [
          "Feedback makes behaviour data unnecessary",
          "Feedback always matches the data exactly",
          "Feedback can only be collected from staff"
        ],
        "d",
        "Correct. The two sources work together.",
        "Not quite. Behaviour data and feedback give different, useful views of the same customers."
      )
    ],
    5
  ),
  activity(
    "week-9-data-patterns",
    "Data: patterns and trends",
    "Check understanding of patterns and trends in business data.",
    "Knowledge check",
    [
      heading("week-9-data-patterns-h", "Data: patterns and trends"),
      para(
        "week-9-data-patterns-p1",
        "A pattern is something that repeats, such as umbrella sales rising every autumn. A trend is a change over time, such as more customers ordering through a mobile app each month. Spotting both helps a business plan ahead."
      ),
      scv(
        "week-9-data-patterns-q1",
        "Ice cream sales rise every summer and fall every winter. What is this?",
        "A pattern that repeats each year",
        [
          "A random mistake in the data",
          "A permanent trend that never changes",
          "A customer complaint"
        ],
        "a",
        "Correct. A repeating change tied to the seasons is a pattern.",
        "Not quite. Something that repeats at regular times is a pattern."
      ),
      scv(
        "week-9-data-patterns-q2",
        "App orders have grown a little every month for a year. What is this?",
        "A trend, because the figures change steadily over time",
        [
          "A pattern that only appears in winter",
          "A sign that the data is unusable",
          "A fixed target set by the manager"
        ],
        "b",
        "Correct. A steady change over time is a trend.",
        "Not quite. A trend describes a change in one direction over time."
      ),
      scv(
        "week-9-data-patterns-q3",
        "How could spotting a seasonal pattern help a shop?",
        "It could order more stock and schedule more staff before the busy period",
        [
          "It could close the shop all year",
          "It could stop recording sales",
          "It could ignore customers during busy periods"
        ],
        "c",
        "Correct. Knowing a busy period is coming lets the shop prepare.",
        "Not quite. Patterns are useful because they help a business plan ahead."
      ),
      scv(
        "week-9-data-patterns-q4",
        "Which tool is most likely to find patterns in very large amounts of sales data?",
        "Data analytics, sometimes supported by Artificial Intelligence (AI)",
        [
          "A paper noticeboard",
          "A pocket calculator used once a year",
          "A guess made by one person"
        ],
        "a",
        "Correct. Analytics tools can search large data sets far faster than a person can.",
        "Not quite. Large data sets need tools that can process them quickly."
      )
    ],
    6
  ),
  activity(
    "week-9-data-decisions",
    "Data: making better-informed decisions",
    "Choose which data helps a decision and explain how IoT, AI, machine learning and cloud support it.",
    "Application",
    [
      heading("week-9-data-decisions-h", "Data: making better-informed decisions"),
      para(
        "week-9-data-decisions-p1",
        "Good decisions need the right data. Internet of Things (IoT) sensors can collect data such as temperature, location or stock levels. Cloud computing can store and share that data. Artificial Intelligence (AI) and Machine Learning (ML), where software learns patterns from data, can help find useful patterns."
      ),
      para(
        "week-9-data-decisions-p2",
        "The skill is matching the decision to the data. More data is not always better. The most helpful data is the data that answers the decision being made."
      ),
      scv(
        "week-9-data-decisions-q1",
        "A cafe wants to decide how many sandwiches to make each morning. Which data helps most?",
        "Sales figures for sandwiches on the same weekday over recent weeks",
        [
          "The number of followers on the owner's personal account",
          "The colour of the delivery van",
          "The number of staff who like coffee"
        ],
        "b",
        "Correct. Past sales on similar days are directly linked to the decision.",
        "Not quite. Choose data that is directly linked to the decision, in this case past sandwich sales."
      ),
      scv(
        "week-9-data-decisions-q2",
        "A warehouse manager wants to know whether chilled food is being kept cold. Which technology supplies the most useful data?",
        "IoT temperature sensors that send readings to a cloud dashboard",
        [
          "A social media advert for the warehouse",
          "A paper form completed once a year",
          "An AR filter for staff photos"
        ],
        "a",
        "Correct. Sensors give regular readings and the cloud dashboard lets managers act on them.",
        "Not quite. The decision needs regular temperature data, which IoT sensors can provide."
      ),
      short(
        "week-9-data-decisions-q3",
        "Harbour View Stores must decide which products to stock more of for the winter. Name two pieces of data that would help this decision and explain why each one helps.",
        "A satisfactory answer names two relevant data items (for example last winter's sales by product, customer search terms, or feedback requests), explains how each supports the stock decision, and may mention a technology such as data analytics or cloud storage. Write at least 200 characters."
      )
    ],
    8
  ),

  // ---------------------------------------------------------------------------
  // Section 4: Improving customer service
  // ---------------------------------------------------------------------------
  activity(
    "week-9-service-needs",
    "Customer service: understanding customer needs",
    "Explain how businesses find out what customers need.",
    "Teaching",
    [
      heading("week-9-service-needs-h", "Customer service: understanding customer needs"),
      para(
        "week-9-service-needs-p1",
        "Customer service means helping customers before, during and after they buy. Before a business can improve it, it needs to understand what customers actually need: quick answers, easy ordering, clear information or help at awkward times."
      ),
      para(
        "week-9-service-needs-p2",
        "Businesses learn about needs from surveys, reviews, support tickets and social media comments. Technology can collect and group this feedback so that common problems are easier to see."
      ),
      scv(
        "week-9-service-needs-q1",
        "Which source is most useful for finding out what customers need?",
        "Customer surveys and support tickets",
        [
          "The manager's guesses only",
          "Last year's staff rota",
          "The brand of the office printer"
        ],
        "a",
        "Correct. Surveys and tickets come directly from customers.",
        "Not quite. The best evidence of customer needs comes from customers themselves."
      ),
      scv(
        "week-9-service-needs-q2",
        "Many Pixel Forge Games players ask the same question about lost progress. What does this tell the team?",
        "Players need clearer help on this issue, so a quick answer or guide could improve service",
        [
          "Players never need help",
          "The team should ignore repeated questions",
          "The game should stop collecting feedback"
        ],
        "c",
        "Correct. Repeated questions show a common need.",
        "Not quite. Repeated questions are a signal that customers need clearer help."
      )
    ],
    5
  ),
  activity(
    "week-9-service-response",
    "Customer service: reducing response times",
    "Explain how technology can help a business reply to customers more quickly.",
    "Teaching",
    [
      heading("week-9-service-response-h", "Customer service: reducing response times"),
      para(
        "week-9-service-response-p1",
        "Response time is how long a customer waits for an answer. Long waits frustrate customers and may lose sales. A common objective is 'reply to all enquiries within two hours'."
      ),
      para(
        "week-9-service-response-p2",
        "Technology can help in several ways. A chatbot can answer simple questions instantly. Automation can sort tickets and send them to the right team. Cloud-based help desk software lets staff see all enquiries in one place."
      ),
      callout(
        "week-9-service-response-c",
        "Objective first",
        "The objective is a faster response. The chatbot, sorting tool and help desk are possible solutions. Choose the one that fits the cause of the delay."
      ),
      scv(
        "week-9-service-response-q1",
        "Customers keep asking 'What are your opening hours?' and staff spend all day answering. Which solution best supports a faster response?",
        "A chatbot that answers common questions straight away",
        [
          "Hiding the opening hours from the website",
          "Asking customers to phone only after 6 pm",
          "Removing the contact page"
        ],
        "d",
        "Correct. A chatbot can answer simple repeated questions at once and free staff for harder queries.",
        "Not quite. The solution should make answers quicker, not harder to find."
      ),
      scv(
        "week-9-service-response-q2",
        "Emails go to one shared inbox and urgent ones are missed. Which tool addresses the cause?",
        "Automation that sorts messages and sends urgent ones to the right person",
        [
          "A larger monitor for the inbox",
          "A social media advert",
          "A new company logo"
        ],
        "a",
        "Correct. Sorting and routing fixes the delay caused by missed urgent messages.",
        "Not quite. Choose the tool that tackles the real cause: urgent messages are not reaching the right person."
      )
    ],
    5
  ),
  activity(
    "week-9-service-availability",
    "Customer service: improving availability",
    "Check understanding of service availability and how technology can extend it.",
    "Knowledge check",
    [
      heading("week-9-service-availability-h", "Customer service: improving availability"),
      para(
        "week-9-service-availability-p1",
        "Availability means customers can get help or use a service when they need it, not only during office hours. Cloud-hosted systems, self-service websites, mobile apps and chatbots can be available at any time of day."
      ),
      para(
        "week-9-service-availability-p2",
        "Availability still needs planning. A chatbot that cannot pass difficult questions to a person during working hours may leave customers stuck."
      ),
      scv(
        "week-9-service-availability-q1",
        "Which change improves service availability?",
        "Adding an online help centre that customers can use at any time",
        [
          "Closing the phone line at lunchtime and not telling anyone",
          "Moving the help desk to an unlisted address",
          "Removing the website"
        ],
        "b",
        "Correct. An always-open help centre lets customers find answers outside office hours.",
        "Not quite. Availability improves when customers can reach help more easily and at more times."
      ),
      scv(
        "week-9-service-availability-q2",
        "Why do many businesses host customer systems in the cloud?",
        "Cloud services can stay online and scale up when many customers use them at once",
        [
          "Cloud services never need any maintenance",
          "Cloud services remove all security risks",
          "Cloud services are only used by individuals at home"
        ],
        "a",
        "Correct. Cloud hosting helps keep systems available even at busy times.",
        "Not quite. Cloud services help with availability and capacity, but they still need care and security."
      ),
      scv(
        "week-9-service-availability-q3",
        "A customer messages a chatbot at midnight with a complicated complaint. What is the best design?",
        "The chatbot records the issue and tells the customer when a person will reply",
        [
          "The chatbot ends the chat without a reply",
          "The chatbot guesses an answer and closes the case",
          "The chatbot deletes the message"
        ],
        "c",
        "Correct. Recording the issue and setting expectations keeps the service reliable while a person is unavailable.",
        "Not quite. Customers need to know their issue has been recorded and when they will hear back."
      ),
      scv(
        "week-9-service-availability-q4",
        "Which objective is about service availability?",
        "Let customers track their order at any time of day through an app",
        [
          "Reduce the cost of printer ink",
          "Redesign the staff room",
          "Hire more managers"
        ],
        "a",
        "Correct. Any-time access is an availability objective.",
        "Not quite. The objective should focus on customers being able to get help or information when needed."
      )
    ],
    6
  ),
  activity(
    "week-9-service-personal",
    "Customer service: personalised support",
    "Classify support tasks and explain that automation cannot solve every problem.",
    "Classification",
    [
      heading("week-9-service-personal-h", "Customer service: personalised support"),
      para(
        "week-9-service-personal-p1",
        "Technology can make support feel more personal. Chatbots can greet a customer by name. Mobile apps can show order history. A cloud Customer Relationship Management (CRM) system stores past conversations so any member of staff can see them. Automation can send helpful updates without anyone typing each one."
      ),
      callout(
        "week-9-service-personal-c",
        "Automation has limits",
        "Automation cannot solve every problem. Upset customers, unusual cases and sensitive situations often need a person who can listen, use judgement and show care. Good service combines technology and people."
      ),
      classify(
        "week-9-service-personal-q1",
        "Decide whether each support task suits automation or needs a person.",
        [
          { id: "auto", label: "Suits automation" },
          { id: "person", label: "Needs a person" }
        ],
        [
          {
            id: "s1",
            text: "Sending a customer a link to reset a forgotten password",
            correctCategoryId: "auto"
          },
          {
            id: "s2",
            text: "Comforting a customer who is upset about a serious mistake with their order",
            correctCategoryId: "person"
          },
          {
            id: "s3",
            text: "Telling a customer the current status of their delivery",
            correctCategoryId: "auto"
          },
          {
            id: "s4",
            text: "Deciding how to resolve an unusual complaint with several unclear facts",
            correctCategoryId: "person"
          },
          {
            id: "s5",
            text: "Answering 'What time do you open on Saturday?'",
            correctCategoryId: "auto"
          },
          {
            id: "s6",
            text: "Handling a sensitive request from a customer who is going through a difficult time",
            correctCategoryId: "person"
          }
        ],
        {
          correct:
            "Well sorted. Simple, repeated tasks suit automation. Sensitive, unusual or emotional situations need a person.",
          incorrect:
            "Not quite. Ask whether the task is simple and repeated, or whether it needs judgement and care."
        }
      ),
      short(
        "week-9-service-personal-q2",
        "Explain one support situation where automation (such as a chatbot) would help a business and one where it would not be enough. Say why in each case.",
        "A satisfactory answer gives one suitable example (for example a simple repeated question) and one unsuitable example (for example an upset customer or an unusual complaint), and explains why a person is needed in the second case. Write at least 200 characters."
      )
    ],
    9
  ),

  // ---------------------------------------------------------------------------
  // Section 5: Communication and collaboration
  // ---------------------------------------------------------------------------
  activity(
    "week-9-collab-employees",
    "Collaboration: communication between employees",
    "Explain why good staff communication is a business objective and how tools help.",
    "Teaching",
    [
      heading("week-9-collab-employees-h", "Collaboration: communication between employees"),
      para(
        "week-9-collab-employees-p1",
        "Employees need to share updates, ask questions and make decisions together. Poor communication leads to repeated work, missed deadlines and mistakes. An objective might be 'make sure every team member sees project updates on the same day'."
      ),
      para(
        "week-9-collab-employees-p2",
        "Tools such as instant messaging, video calls and shared calendars help teams keep in touch. The tool is the solution. The objective is clear, timely communication."
      ),
      scv(
        "week-9-collab-employees-q1",
        "Which is an objective about communication between employees?",
        "Make sure every team member sees project updates on the day they are posted",
        [
          "Sell more copies of the game",
          "Reduce the cost of electricity",
          "Open a second shop"
        ],
        "a",
        "Correct. The objective is about staff sharing updates.",
        "Not quite. Look for the objective that is about how staff communicate."
      ),
      scv(
        "week-9-collab-employees-q2",
        "Updates are sent by private email and some staff are left out. Which solution supports the objective?",
        "A team messaging channel where everyone can read updates",
        [
          "A longer email subject line",
          "A new office plant",
          "A ban on all updates"
        ],
        "c",
        "Correct. A shared channel makes sure everyone sees the same information.",
        "Not quite. The problem is that some staff are left out, so the solution should share updates with everyone."
      )
    ],
    5
  ),
  activity(
    "week-9-collab-remote",
    "Collaboration: remote working",
    "Explain how technology supports remote working and what to watch for.",
    "Teaching",
    [
      heading("week-9-collab-remote-h", "Collaboration: remote working"),
      para(
        "week-9-collab-remote-p1",
        "Remote working means staff work from home or another location. A business may want remote working to hire from a wider area, reduce travel or give staff flexibility."
      ),
      para(
        "week-9-collab-remote-p2",
        "Cloud tools, video calls and secure remote access let remote staff work almost as if they were together. Businesses must also think about security, reliable internet and keeping people connected so nobody feels isolated."
      ),
      callout(
        "week-9-collab-remote-c",
        "Pixel Forge Games example",
        "Pixel Forge Games has artists, programmers and testers in different places. Its objective is for the whole team to work on the same game without delays caused by distance."
      ),
      scv(
        "week-9-collab-remote-q1",
        "Which technology most directly supports remote working?",
        "Cloud file storage and video calling tools",
        [
          "A noticeboard in a closed office",
          "A paper timetable on one desk",
          "A printed company brochure"
        ],
        "a",
        "Correct. Cloud tools and video calls let staff share files and talk wherever they are.",
        "Not quite. Remote staff need digital tools they can use from anywhere."
      ),
      scv(
        "week-9-collab-remote-q2",
        "What is one challenge a business should plan for when staff work remotely?",
        "Keeping company data secure on staff home networks and devices",
        [
          "Remote staff never need support",
          "Remote working always costs nothing",
          "Remote staff cannot use any shared files"
        ],
        "d",
        "Correct. Security and support need planning when staff are away from the office.",
        "Not quite. Remote working works well but brings challenges such as data security."
      )
    ],
    5
  ),
  activity(
    "week-9-collab-sharing",
    "Collaboration: sharing information",
    "Apply ideas about sharing information safely and clearly using cloud and Software as a Service tools.",
    "Application",
    [
      heading("week-9-collab-sharing-h", "Collaboration: sharing information"),
      para(
        "week-9-collab-sharing-p1",
        "Teams need one trusted place for documents, plans and designs. Shared cloud storage keeps files in one place, and Software as a Service (SaaS) tools, which are applications used online rather than installed on each computer, let several people edit the same document."
      ),
      para(
        "week-9-collab-sharing-p2",
        "Good sharing also means controlling who can see what. Not everyone needs access to every file, so businesses use permissions to protect sensitive information."
      ),
      scv(
        "week-9-collab-sharing-q1",
        "Three designers each keep their own copy of a character sheet and the versions do not match. Which objective and solution fit best?",
        "Objective: everyone works from the latest version. Solution: one shared online file everyone edits",
        [
          "Objective: buy more laptops. Solution: send files by post",
          "Objective: reduce marketing. Solution: stop sharing files",
          "Objective: increase prices. Solution: delete all copies"
        ],
        "b",
        "Correct. A single shared file means everyone sees the latest version.",
        "Not quite. The problem is mismatched copies, so the objective is one current version and the solution is a shared file."
      ),
      scv(
        "week-9-collab-sharing-q2",
        "Why should a business control who can open certain files?",
        "To protect sensitive information while still letting the right people work together",
        [
          "To stop anyone from ever using the files",
          "To make sharing slower for everyone",
          "Because file permissions are only for personal accounts"
        ],
        "a",
        "Correct. Permissions balance collaboration and protection.",
        "Not quite. Permissions let the right people see the right information."
      ),
      short(
        "week-9-collab-sharing-q3",
        "Harbour View Stores has staff in the shop and in the head office who keep different versions of the same price list. State the problem, a suitable objective and one tool that could help. Explain how it helps.",
        "A satisfactory answer states the problem (different versions of the price list), a clear objective (for example everyone uses the current list), a suitable tool (for example shared cloud storage or an online spreadsheet) and explains how it solves the problem. Write at least 200 characters."
      )
    ],
    8
  ),
  activity(
    "week-9-collab-locations",
    "Collaboration across locations",
    "Match cloud, SaaS, mobile, 5G and collaborative platforms to how they help teams in different places.",
    "Classification",
    [
      heading("week-9-collab-locations-h", "Collaboration across locations"),
      para(
        "week-9-collab-locations-p1",
        "Many businesses work across several sites, countries or time zones. Several technologies help: cloud computing stores and shares files online; Software as a Service (SaaS) delivers applications through the internet; mobile devices let staff work on the move; 5G (fifth generation mobile networks) gives fast mobile connections; and collaborative platforms bring chat, calls and documents into one place."
      ),
      classify(
        "week-9-collab-locations-q1",
        "Match each situation to the technology that best supports it.",
        [
          { id: "cloud", label: "Cloud computing" },
          { id: "saas", label: "SaaS" },
          { id: "mobile", label: "Mobile devices" },
          { id: "fiveg", label: "5G" },
          { id: "platform", label: "Collaborative platform" }
        ],
        [
          {
            id: "c1",
            text: "A design pack is stored online so that staff in two countries can open it",
            correctCategoryId: "cloud"
          },
          {
            id: "c2",
            text: "Staff open an online document editor in a browser without installing software",
            correctCategoryId: "saas"
          },
          {
            id: "c3",
            text: "A site manager approves a request from a tablet while walking round a building",
            correctCategoryId: "mobile"
          },
          {
            id: "c4",
            text: "A field engineer uploads large photos quickly from a remote site with a fast mobile connection",
            correctCategoryId: "fiveg"
          },
          {
            id: "c5",
            text: "A team uses one workspace for chat, video calls, task lists and shared files",
            correctCategoryId: "platform"
          }
        ],
        {
          correct:
            "Well matched. Each technology helps teams in different places in a slightly different way.",
          incorrect:
            "Not quite. Think about the main benefit: storing online, using software online, working on the move, fast mobile connection or one shared workspace."
        }
      ),
      scv(
        "week-9-collab-locations-q2",
        "A business has offices in London and Leeds. Which objective is about collaboration across locations?",
        "Let both offices work on the same project files without delay",
        [
          "Increase the price of every product",
          "Reduce the number of customer surveys",
          "Remove all mobile phones from staff"
        ],
        "a",
        "Correct. The objective is about teams in different places working together.",
        "Not quite. Look for the objective that connects teams in different places."
      )
    ],
    8
  ),

  // ---------------------------------------------------------------------------
  // Section 6: Business problem-solving scenarios
  // ---------------------------------------------------------------------------
  activity(
    "week-9-scenario-retail",
    "Scenario: Harbour View Stores attracts new customers",
    "Identify the problem, objective, technology and benefit for a retailer struggling to attract new customers.",
    "Application",
    [
      heading("week-9-scenario-retail-h", "Scenario: Harbour View Stores attracts new customers"),
      para(
        "week-9-scenario-retail-p1",
        "Harbour View Stores is a small chain of homeware shops. Sales have been flat for a year. Most customers are regulars. Few new people walk in, and the shop's website gets very little traffic."
      ),
      callout(
        "week-9-scenario-retail-c",
        "Four steps to follow",
        "1. Identify the problem. 2. Set the objective. 3. Choose a suitable technology. 4. Explain how the technology helps achieve the objective."
      ),
      scv(
        "week-9-scenario-retail-q1",
        "Step 1: What is the problem?",
        "Too few new customers are finding the shops and website",
        [
          "Staff are paid too much",
          "The shop windows are the wrong colour",
          "Customers dislike the products"
        ],
        "a",
        "Correct. The facts say few new people visit, so reach is the problem.",
        "Not quite. The scenario says few new people visit the shops or website, which is a reach problem."
      ),
      scv(
        "week-9-scenario-retail-q2",
        "Step 2: Which is the best objective?",
        "Increase the number of first-time customers by 20 per cent in six months",
        [
          "Buy an AR app",
          "Be popular",
          "Spend more on tills"
        ],
        "c",
        "Correct. It names the result, a measure and a time frame without naming a tool.",
        "Not quite. 'Buy an AR app' is a solution, and 'Be popular' is too vague to measure."
      ),
      scv(
        "week-9-scenario-retail-q3",
        "Step 3 and 4: Which technology and explanation fit best?",
        "Social media advertising, because it can show the shop's products to many local people who have not visited before",
        [
          "A staff chat tool, because it makes internal messages faster",
          "IoT temperature sensors, because they record fridge temperatures",
          "A cloud payroll system, because it pays staff on time"
        ],
        "d",
        "Correct. Social media advertising matches the objective of reaching new customers.",
        "Not quite. The other tools are useful elsewhere but do not help the shop reach new customers."
      ),
      heading("week-9-scenario-retail-h2", "Now apply it"),
      short(
        "week-9-scenario-retail-q4",
        "Choose a different technology from the one in the guided example (for example Augmented Reality (AR), data analytics or a mobile app). State the problem, the objective, the technology and how it helps Harbour View Stores attract new customers.",
        "A satisfactory answer states the problem (few new customers), a clear objective, names a suitable technology other than social media advertising, and explains how it would help the objective. It should show that the technology is the solution, not the objective. Write at least 200 characters."
      )
    ],
    10
  ),
  activity(
    "week-9-scenario-health",
    "Scenario: long waits at a health centre",
    "Identify the problem, objective, technology and benefit for a healthcare provider with long appointment waits.",
    "Application",
    [
      heading("week-9-scenario-health-h", "Scenario: long waits at a health centre"),
      para(
        "week-9-scenario-health-p1",
        "Riverside Health Centre is a busy local clinic. Patients ring at 8 am to book appointments, but the phone lines are jammed. Many patients wait on hold for a long time and some give up. Receptionists are overloaded and patients are frustrated."
      ),
      callout(
        "week-9-scenario-health-c",
        "Four steps to follow",
        "1. Identify the problem. 2. Set the objective. 3. Choose a suitable technology. 4. Explain how the technology helps achieve the objective. Remember that health information is sensitive and must be kept private."
      ),
      scv(
        "week-9-scenario-health-q1",
        "Step 1: What is the problem?",
        "Patients wait too long to get through and book an appointment",
        [
          "The clinic has too many plants in reception",
          "Patients prefer waiting rooms to be silent",
          "The clinic building is too large"
        ],
        "b",
        "Correct. The scenario describes jammed phone lines and long waits to book.",
        "Not quite. The problem is long waits to book an appointment."
      ),
      scv(
        "week-9-scenario-health-q2",
        "Step 2: Which is the best objective?",
        "Reduce the time it takes a patient to book an appointment to under five minutes",
        [
          "Install a mobile app",
          "Make receptionists work faster",
          "Have no phone calls at all"
        ],
        "a",
        "Correct. It describes a measurable result without naming a tool.",
        "Not quite. Naming an app is a solution, and the other options are not measurable or fair objectives."
      ),
      scv(
        "week-9-scenario-health-q3",
        "Step 3 and 4: Which technology and explanation fit best?",
        "An online booking system on a mobile app and website, because patients can book at any time without waiting on hold",
        [
          "A drone that delivers letters, because it flies quickly",
          "A Virtual Reality (VR) waiting room, because it looks impressive",
          "A blockchain ledger for staff lunches, because it records transactions"
        ],
        "c",
        "Correct. Online booking removes the phone queue and is available outside opening hours.",
        "Not quite. The technology must remove the booking queue. Online booking does this directly."
      ),
      scv(
        "week-9-scenario-health-q4",
        "Which limit should the clinic remember about automation?",
        "Patients with urgent or complex needs still need to speak to a trained person",
        [
          "Automation can safely make every clinical decision",
          "Automation means patient data does not need protection",
          "Automation removes the need for any receptionist"
        ],
        "a",
        "Correct. Automation helps with simple booking but cannot replace people for urgent or complex needs.",
        "Not quite. Automation supports staff. It does not replace human judgement or remove the need to protect data."
      ),
      heading("week-9-scenario-health-h2", "Now apply it"),
      short(
        "week-9-scenario-health-q5",
        "Suggest a second technology that could help Riverside Health Centre reduce waiting times (for example automated text reminders or a cloud scheduling system). State the objective, name the technology and explain how it helps.",
        "A satisfactory answer states a clear objective linked to waiting times, names a suitable technology other than the online booking system, and explains how it helps. A stronger answer mentions keeping patient data private. Write at least 200 characters."
      )
    ],
    10
  ),
  activity(
    "week-9-scenario-logistics",
    "Scenario: tracking deliveries accurately",
    "Identify the problem, objective, technology and benefit for a logistics company that cannot track deliveries.",
    "Application",
    [
      heading("week-9-scenario-logistics-h", "Scenario: tracking deliveries accurately"),
      para(
        "week-9-scenario-logistics-p1",
        "Northway Logistics delivers parcels for online shops. Drivers write delivery times on paper and the office phones them for updates. Customers keep asking where their parcels are, and the office often cannot give an accurate answer."
      ),
      callout(
        "week-9-scenario-logistics-c",
        "Four steps to follow",
        "1. Identify the problem. 2. Set the objective. 3. Choose a suitable technology. 4. Explain how the technology helps achieve the objective."
      ),
      scv(
        "week-9-scenario-logistics-q1",
        "Step 1: What is the problem?",
        "The company cannot see where parcels are or give customers accurate updates",
        [
          "Parcels are the wrong shape",
          "The vans are painted the wrong colour",
          "Drivers work too many hours"
        ],
        "c",
        "Correct. Without live information, the office cannot answer customer questions accurately.",
        "Not quite. The scenario focuses on missing, inaccurate tracking information."
      ),
      scv(
        "week-9-scenario-logistics-q2",
        "Step 2: Which is the best objective?",
        "Give customers an accurate parcel location and delivery estimate within five minutes of any request",
        [
          "Buy GPS devices",
          "Be a faster company",
          "Stop answering questions"
        ],
        "a",
        "Correct. It sets a clear, measurable result for customers.",
        "Not quite. 'Buy GPS devices' is a solution and the other options are vague or unhelpful."
      ),
      scv(
        "week-9-scenario-logistics-q3",
        "Step 3 and 4: Which technology and explanation fit best?",
        "Internet of Things (IoT) trackers on parcels or vans that send locations over a mobile network to a cloud system the office can see",
        [
          "A chatbot that writes marketing slogans",
          "An AR filter for drivers' photos",
          "A video call between drivers during deliveries"
        ],
        "b",
        "Correct. IoT trackers provide live location data and the cloud lets staff and customers see it.",
        "Not quite. The technology must collect and share location data automatically."
      ),
      scv(
        "week-9-scenario-logistics-q4",
        "Which extra benefit could the same data bring?",
        "Spotting routes that are often late so managers can plan better ones",
        [
          "Making every delivery arrive before it is sent",
          "Removing the need for drivers",
          "Guaranteeing there will never be traffic"
        ],
        "d",
        "Correct. Delivery data can reveal patterns that help managers improve routes.",
        "Not quite. Data helps with planning but cannot remove traffic or the need for drivers."
      ),
      heading("week-9-scenario-logistics-h2", "Now apply it"),
      short(
        "week-9-scenario-logistics-q5",
        "Northway Logistics also wants to reduce the number of failed deliveries. Choose a technology, state the objective and explain how the technology helps (for example a mobile app that lets customers choose a delivery time).",
        "A satisfactory answer sets a clear objective about failed deliveries, names a suitable technology (for example a mobile app, automated text alerts or data analytics), and explains how it helps. Write at least 200 characters."
      )
    ],
    10
  ),
  activity(
    "week-9-scenario-games",
    "Scenario: Pixel Forge Games remote team communication",
    "Identify the problem, objective, technology and benefit for remote team communication problems at Pixel Forge Games, then check key ideas.",
    "Application",
    [
      heading("week-9-scenario-games-h", "Scenario: Pixel Forge Games remote team communication"),
      para(
        "week-9-scenario-games-p1",
        "Pixel Forge Games has artists in Manchester, programmers in Glasgow and testers in Cardiff. Updates are sent by email and messages are often missed. People work from different file copies, and testers sometimes report bugs in old versions of the game."
      ),
      callout(
        "week-9-scenario-games-c",
        "Four steps to follow",
        "1. Identify the problem. 2. Set the objective. 3. Choose a suitable technology. 4. Explain how the technology helps achieve the objective."
      ),
      scv(
        "week-9-scenario-games-q1",
        "Step 1: What is the problem?",
        "Updates and files are scattered, so team members miss information and use old versions",
        [
          "The studio has too many players",
          "The game has too many levels",
          "The studio is too good at marketing"
        ],
        "a",
        "Correct. Missed messages and mismatched files are communication problems.",
        "Not quite. The scenario describes missed messages and old file versions."
      ),
      scv(
        "week-9-scenario-games-q2",
        "Step 2: Which is the best objective?",
        "Make sure everyone sees updates on the day they are sent and works from the current build",
        [
          "Switch to a new chat app",
          "Send more emails",
          "Work in a single room only"
        ],
        "b",
        "Correct. It states a clear result about information and versions without naming a tool.",
        "Not quite. Switching tools is a solution, and the other options do not solve the problem."
      ),
      scv(
        "week-9-scenario-games-q3",
        "Step 3 and 4: Which technology and explanation fit best?",
        "A collaborative platform with cloud file storage, because chat, tasks and the latest build are all in one place for every location",
        [
          "A drone that carries messages between cities",
          "A wearable step counter for each tester",
          "A paper noticeboard in the Manchester office"
        ],
        "c",
        "Correct. One shared platform removes scattered updates and old versions.",
        "Not quite. The technology must bring updates and files together for people in different places."
      ),
      heading("week-9-scenario-games-h2", "Now apply it"),
      short(
        "week-9-scenario-games-q4",
        "Pixel Forge Games also wants its remote staff to feel connected to each other. Suggest one way technology could help, state the objective, and explain what the studio should still do without technology.",
        "A satisfactory answer sets an objective about staff connection, names a suitable technology (for example regular video calls or a team chat channel), explains how it helps, and mentions something people still need to do directly, such as checking in with colleagues. Write at least 200 characters."
      ),
      heading("week-9-scenario-games-h3", "Quick check"),
      scv(
        "week-9-scenario-games-q5",
        "Which statement best sums up this week?",
        "Start with the problem, set a clear objective, then choose a technology that helps achieve it",
        [
          "Choose the newest technology first and find a use for it later",
          "An objective and a solution always mean the same thing",
          "Technology can solve every business problem without people"
        ],
        "a",
        "Correct. Problem, objective and then solution is the right order.",
        "Not quite. The objective comes before the technology, and people still matter."
      ),
      scv(
        "week-9-scenario-games-q6",
        "Which is an objective rather than a solution?",
        "Reduce the time customers wait for an answer",
        [
          "Introduce an AI chatbot",
          "Buy new tablets for staff",
          "Move files to the cloud"
        ],
        "a",
        "Correct. It describes a result. The other options are tools or actions.",
        "Not quite. Tools and actions are solutions. An objective describes the result wanted."
      ),
      scv(
        "week-9-scenario-games-q7",
        "How does this link to business uses of emerging technologies?",
        "It asks you to explain how emerging technologies are used in business, including the goals they support",
        [
          "It only asks you to name technologies",
          "It is about personal hobbies only",
          "It ignores the purpose of technology"
        ],
        "d",
        "Correct. Explaining the objective behind a technology makes your explanation of business uses stronger.",
        "Not quite. Business uses are about explaining uses and the purposes they serve."
      )
    ],
    12
  ),

  // ---------------------------------------------------------------------------
  // Section 7: Reflection
  // ---------------------------------------------------------------------------
  activity(
    "week-9-reflection",
    "Reflection: technology and a business objective",
    "Explain how an emerging technology could help one organisation achieve a specific business objective.",
    "Reflection",
    [
      heading("week-9-reflection-h", "Reflection: technology and a business objective"),
      para(
        "week-9-reflection-p1",
        "This reflection brings Week 9 together. Choose one organisation: Pixel Forge Games, Harbour View Stores (the retailer from this week), or another organisation you know well. Then explain how one emerging technology could help it achieve one specific business objective."
      ),
      para(
        "week-9-reflection-p2",
        "This is formative practice and summative-style preparation: you will practise a clear explanation with reason and technology. It is not official assignment evidence. It is your own thinking, so there are no model answers to copy. Your tutor will give feedback on the clarity of your explanation."
      ),
      callout(
        "week-9-reflection-c",
        "Check your answer",
        "A strong answer names the organisation, states a clear objective, identifies the problem behind it, names one suitable emerging technology and explains how that technology helps. Remember that the technology is the solution, not the objective."
      ),
      reflection(
        "week-9-reflection-q",
        "Choose Pixel Forge Games, Harbour View Stores or another organisation. State one specific business objective. Explain how one emerging technology could help the organisation achieve it. Include the problem the objective addresses and one limit or risk to think about.",
        500,
        "Sentence starters: The organisation I chose is... Its problem is... Its objective is... The technology I would suggest is... It helps because... One limit or risk is... Write at least 500 characters. Paste is disabled."
      )
    ],
    15
  )
];

const activityIds = week9Activities.map((item) => item.id);

if (activityIds.length !== 25) {
  console.error(`Expected 25 week-9 activities but found ${activityIds.length}.`);
  process.exit(1);
}
if (new Set(activityIds).size !== activityIds.length) {
  console.error("Duplicate week-9 activity IDs found.");
  process.exit(1);
}

const activitiesPath = path.join(ROOT, "activities.json");
const existing = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const withoutWeek9 = existing.filter((item) => !String(item.id || "").startsWith("week-9-"));
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek9, ...week9Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-9-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-9-session",
    "0.1.0",
    {
      title: "Week 9 session",
      kind: "session",
      summary:
        "One 1.5-hour session on business objectives, problems vs solutions, and emerging technologies that support objectives.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-9", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-9");
weeks.push(
  envelope(
    "lp.content.week",
    "week-9",
    "0.1.0",
    {
      teachingWeek: 9,
      title: "Business Objectives",
      status: "planned",
      professionalPractice: "Explain personal and business uses of emerging technologies",
      route: "week-9/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-9-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-9")) curriculum.relationships.weeks.push("week-9");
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
for (const act of week9Activities) {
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
