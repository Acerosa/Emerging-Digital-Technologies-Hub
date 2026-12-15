#!/usr/bin/env node
"use strict";

/**
 * Author Week 15: Researching emerging technologies within a sector.
 * Internal mapping: learning outcome LO2, assessment criterion AC2.3
 * (research the use of emerging technologies within a sector).
 * Criterion codes stay in this comment and in learningOutcomes.
 * They are not written into learner-facing copy.
 *
 * Regenerates week-15 activities, session, week row and package.json.
 * Only week-15-* activities and the week-15 session/week rows are replaced.
 * All other weeks are preserved unchanged.
 *
 * Teaching week commencing 4 January 2027.
 * Learners research how emerging technologies are used inside a sector:
 * sector versus organisation, needs before tools, matching technologies,
 * judging sources, and recording evidence in their own words.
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

const week15Activities = [
  build(
    "week-15-sector-or-organisation",
    "Sector or organisation",
    "Tell a sector apart from one organisation that works inside it.",
    "Knowledge check",
    4,
    [
      "A sector is a part of the economy made up of many organisations that do related work. Healthcare, retail, games, education, manufacturing, logistics, agriculture and finance are sectors. An organisation is one employer, business, trust, school or service inside a sector.",
      "Healthcare is the sector. A hospital trust is one organisation inside it. Retail is the sector. One high-street retailer is an organisation. Mixing the two up makes research vague, because a whole sector does not share one building, one budget or one technology choice.",
      {
        title: "Name both",
        text: "Strong research names the sector and the organisation. 'Healthcare' is too wide if you mean one hospital trust. 'A hospital trust' is too narrow if you mean every health service in the country."
      }
    ],
    [
      mc(
        "week-15-sector-or-organisation",
        1,
        "Which statement best describes a sector?",
        "A part of the economy made up of many organisations that do related work, such as healthcare or retail",
        [
          "One named organisation only, such as a single hospital trust, with no wider group",
          "The brand name of one piece of software",
          "A shopping list of new devices, with no organisations included"
        ],
        0,
        "Correct. A sector groups many organisations that do related work. One trust, one brand or a device list is not a sector.",
        "Not quite. A single trust is an organisation. A software brand or a device list is not a part of the economy made up of many related organisations."
      ),
      mc(
        "week-15-sector-or-organisation",
        2,
        "Which pairing is correct?",
        "Healthcare is the sector, and a hospital trust is one organisation inside it",
        [
          "A hospital trust is the sector, and healthcare is only that trust's staff newsletter",
          "Retail means one shop's staff rota, not a wider group of sellers",
          "A sector is always a single games studio and never a wider industry"
        ],
        1,
        "Correct. The sector is the wider group. The hospital trust is one organisation inside healthcare.",
        "Not quite. A newsletter, a rota or one studio does not replace the wider sector. Keep the sector and the organisation as two different things."
      )
    ]
  ),

  build(
    "week-15-sectors-everyday",
    "Healthcare, retail, games and education",
    "Place familiar organisations into healthcare, retail, games or education.",
    "Knowledge check",
    4,
    [
      "Healthcare covers hospitals, clinics and care services. Retail covers shops and online selling to the public. Games covers studios that design and release video games. Education covers schools, colleges and training providers.",
      "The same high street can hold all four. A pharmacy counter inside a supermarket does not turn the whole supermarket into a hospital. A college that uses a game in a lesson is still an education organisation. Judge the main work the organisation does.",
      {
        title: "Judge the main work",
        text: "Ask what the organisation mainly provides. Selling goods to the public is retail. Teaching courses is education. Making video games is games. Running wards and clinics is healthcare."
      }
    ],
    [
      mc(
        "week-15-sectors-everyday",
        1,
        "A supermarket chain sells food and household goods to the public in shops and online. Some branches have a pharmacy counter. Which sector fits the chain's main work?",
        "Retail, because its main work is selling goods to the public",
        [
          "Healthcare, because a pharmacy counter turns the whole chain into a hospital",
          "Games, because some shops sell consoles as well as food",
          "Education, because recipe cards on a website are the same as a college"
        ],
        2,
        "Correct. A pharmacy counter or a console aisle does not change the main work. This chain is in retail.",
        "Not quite. Extra services do not rewrite the main work. Selling goods to the public is retail, not healthcare, games or education."
      ),
      mc(
        "week-15-sectors-everyday",
        2,
        "A studio designs video games and releases them for players to buy online. Which sector is it in?",
        "Games, because its main work is designing and releasing video games",
        [
          "Education, because players might learn a skill while they play",
          "Retail, because taking payment is the same as running a supermarket",
          "Healthcare, because long play sessions can affect how people feel"
        ],
        3,
        "Correct. The studio's main work is making video games, so it sits in the games sector.",
        "Not quite. Learning, payment and wellbeing can matter, but they do not move a games studio into education, retail or healthcare."
      )
    ]
  ),

  build(
    "week-15-sectors-industry",
    "Manufacturing, logistics, agriculture and finance",
    "Place organisations into manufacturing, logistics, agriculture or finance.",
    "Knowledge check",
    4,
    [
      "Manufacturing is factories and workshops that make products. Logistics is storing goods and moving them to the next place. Agriculture is farming and producing food from the land. Finance is banks, building societies and other services that look after money, accounts and loans.",
      "These sectors work together and still stay different. A factory may send goods out, but making the goods is manufacturing. A delivery firm may move food, but moving it is logistics. A farm may borrow money, but growing food is agriculture. A bank may have a high-street branch, but accounts and loans are finance.",
      {
        title: "Do not stop at the building",
        text: "A warehouse, a field, a branch and a factory can look similar from the pavement. Ask whether the organisation makes, moves, grows or handles money."
      }
    ],
    [
      mc(
        "week-15-sectors-industry",
        1,
        "A company does not make the goods. It stores them and delivers them to shops. Which sector is that?",
        "Logistics, because the work is storing goods and moving them on",
        [
          "Manufacturing, because any firm that touches goods must be a factory",
          "Agriculture, because delivered goods might include food",
          "Finance, because the company is paid for the deliveries"
        ],
        1,
        "Correct. Storing and delivering goods is logistics, even when the goods were made or grown by someone else.",
        "Not quite. Making is manufacturing, growing is agriculture, and being paid does not make a delivery firm a bank. This work is logistics."
      ),
      mc(
        "week-15-sectors-industry",
        2,
        "A business grows vegetables and raises livestock for food. It is not a bank and it does not run a parcel network. Which sector is it in?",
        "Agriculture, because its main work is growing and raising food",
        [
          "Finance, because farms sometimes borrow money to buy equipment",
          "Logistics, because the food is later taken to shops",
          "Manufacturing, because food is a product people buy"
        ],
        0,
        "Correct. Growing crops and raising livestock is agriculture. Later transport or a loan does not change that main work.",
        "Not quite. Borrowing, delivery and the fact that food is sold do not turn a farm into finance, logistics or manufacturing."
      )
    ]
  ),

  build(
    "week-15-sort-sectors",
    "Sort organisations into sectors",
    "Classify organisations by the sector their main work belongs to.",
    "Classification",
    5,
    [
      "Use the main work, not a side activity. A hospital trust runs wards and clinics. A supermarket sells to the public. A games studio makes video games. A college teaches courses. A factory makes products. A delivery firm stores and moves goods. A farm grows food. A bank looks after accounts and loans.",
      "Two organisations can share a sector and still be separate. Two hospital trusts are both in healthcare, but each trust has its own sites, staff and choices.",
      {
        title: "One clear home",
        text: "If an organisation does a small amount of another sector's work, keep it where its main work sits."
      }
    ],
    [
      classify(
        "week-15-sort-sectors-q1",
        "Sort each organisation into the sector that matches its main work.",
        [
          { id: "healthcare", label: "Healthcare" },
          { id: "retail", label: "Retail" },
          { id: "games", label: "Games" },
          { id: "education", label: "Education" },
          { id: "manufacturing", label: "Manufacturing" },
          { id: "logistics", label: "Logistics" },
          { id: "agriculture", label: "Agriculture" },
          { id: "finance", label: "Finance" }
        ],
        [
          {
            id: "sec1",
            text: "A hospital trust that runs wards and clinics",
            correctCategoryId: "healthcare"
          },
          {
            id: "sec2",
            text: "A supermarket chain that sells food to the public",
            correctCategoryId: "retail"
          },
          {
            id: "sec3",
            text: "A studio that designs and releases video games",
            correctCategoryId: "games"
          },
          {
            id: "sec4",
            text: "A further education college that teaches courses",
            correctCategoryId: "education"
          },
          {
            id: "sec5",
            text: "A factory that assembles electric motors",
            correctCategoryId: "manufacturing"
          },
          {
            id: "sec6",
            text: "A firm that stores goods and delivers them to shops",
            correctCategoryId: "logistics"
          },
          {
            id: "sec7",
            text: "A farm that grows vegetables",
            correctCategoryId: "agriculture"
          },
          {
            id: "sec8",
            text: "A bank that provides current accounts and loans",
            correctCategoryId: "finance"
          }
        ],
        {
          correct:
            "Well sorted. Each organisation sits in the sector that matches its main work: care, selling, games, teaching, making, moving goods, farming or money services.",
          incorrect:
            "Not quite. Ignore side activities. Wards are healthcare, selling to the public is retail, making games is games, teaching is education, assembling products is manufacturing, storing and delivering is logistics, growing food is agriculture, and accounts and loans are finance."
        }
      ),
      mc(
        "week-15-sort-sectors",
        2,
        "Why can two organisations be in the same sector and still be separate organisations?",
        "They do related work, but each one is its own employer or service with its own decisions",
        [
          "A sector can contain only one organisation, so two names always mean two sectors",
          "Organisations in one sector must buy the same technology",
          "Once the sector is named, the organisation no longer needs to be named"
        ],
        0,
        "Correct. A sector is a group. Each organisation inside it still makes its own choices.",
        "Not quite. A sector holds many organisations. They do related work, but they are not one employer and they do not have to buy the same tools."
      )
    ]
  ),

  build(
    "week-15-need-before-tool",
    "Name the problem first",
    "Explain why a sector problem should be named before a technology is chosen.",
    "Knowledge check",
    4,
    [
      "A sector need is a problem or job that organisations in that sector must deal with. Examples include nurses seeing test results too late, shops losing track of stock, or drivers waiting at a crowded loading bay. The need is about the work, not about a product name.",
      "Choosing a technology first is a weak order. A new tool can be impressive and still miss the problem. If you name the problem in ordinary words, you can ask what would have to improve, and only then ask which technology is worth investigating.",
      {
        title: "Problem, then tool",
        text: "Write the problem as something a person would notice at work. 'Vans wait because the bays are blocked' is a need. 'Buy the newest gadget' is not."
      }
    ],
    [
      mc(
        "week-15-need-before-tool",
        1,
        "Why should research name the sector problem before it names a technology?",
        "The problem shows what would need to improve, so you can judge whether a technology really matches",
        [
          "The newest product is always the right choice in every sector",
          "A problem stops mattering once a budget has been approved",
          "A technology should be chosen by how exciting the advert looks"
        ],
        3,
        "Correct. The problem gives you a test. A technology is worth investigating when it could help with that problem.",
        "Not quite. Novelty, a budget or an exciting advert does not show that a tool matches the work. Start with the problem."
      ),
      mc(
        "week-15-need-before-tool",
        2,
        "A logistics firm says drivers arrive with the right goods, but crowded loading bays make vans wait and customers receive late updates. What should the research describe first?",
        "The crowded loading bays and the late customer updates",
        [
          "A drone model number copied from an advert",
          "The colour of the company logo",
          "A video game that staff play on their breaks"
        ],
        2,
        "Correct. The need is the blocked bays and the late updates. A product number comes later, if it matches that problem.",
        "Not quite. A model number, a logo or a break-time game does not describe the bay problem. Describe the work that is going wrong."
      )
    ]
  ),

  build(
    "week-15-name-the-need",
    "Spot the need in a description",
    "Identify the sector need inside a short workplace description.",
    "Knowledge check",
    4,
    [
      "A useful description says who is affected, what goes wrong, and when they find out. 'Engineers hear about a failing machine only after the line has stopped' is a need. 'We want a robot because robots are modern' is a technology wish.",
      "Retail example: staff sell an item in the shop after the stockroom has already run out, because they cannot see an accurate count. The need is a reliable view of stock. A headset tour of the high street does not answer that need.",
      {
        title: "Keep the wish out of the need",
        text: "If the sentence is mostly a product, it is not yet a need. If the sentence describes work going wrong for staff or customers, it is a need."
      }
    ],
    [
      mc(
        "week-15-name-the-need",
        1,
        "A factory's machines stop without warning. Engineers find out only when the production line has already halted. Which sentence is the need?",
        "Engineers need earlier warning that a machine is becoming unreliable",
        [
          "The factory needs any robot because robots are modern",
          "The factory needs a video game about engineering",
          "The factory needs to delete its maintenance records"
        ],
        0,
        "Correct. The need is earlier warning before the line stops. A modern label, a game or deleting records does not state that problem.",
        "Not quite. Modern robots, a game and deleted records do not describe the warning problem. The need is to know sooner that a machine is failing."
      ),
      mc(
        "week-15-name-the-need",
        2,
        "A high-street retailer keeps selling items after the stockroom has run out, because staff cannot see an accurate count. Which description should lead the research?",
        "Staff need a reliable view of what is still in stock",
        [
          "The retailer should start by filming a virtual reality tour of the high street",
          "The need is to print a plastic model of every product",
          "The need is whatever technology a celebrity mentioned this month"
        ],
        3,
        "Correct. The research should lead with the stock-count problem. Other tools may be interesting and still miss this need.",
        "Not quite. A tour, a plastic model or a celebrity mention does not describe the inaccurate stock count. Lead with that problem."
      )
    ]
  ),

  build(
    "week-15-need-or-tool",
    "Need or technology-first",
    "Classify statements as a sector need or a technology-first choice.",
    "Classification",
    5,
    [
      "A sector need names the work problem. A technology-first choice names a tool, a trend or a wish before the problem is clear. Both can appear in the same meeting. Your job is to separate them.",
      "Artificial intelligence, drones and headsets can be worth investigating later. They become a weak starting point when nobody has said what is going wrong.",
      {
        title: "Listen for the order",
        text: "If the sentence starts with a problem for staff, patients or customers, it is a need. If it starts with a purchase or a trend, it is technology-first."
      }
    ],
    [
      classify(
        "week-15-need-or-tool-q1",
        "Sort each statement as a sector need or a technology-first choice.",
        [
          { id: "need", label: "Sector need" },
          { id: "tool", label: "Technology-first choice" }
        ],
        [
          {
            id: "nt1",
            text: "Wards cannot get test results to the right nurse quickly enough",
            correctCategoryId: "need"
          },
          {
            id: "nt2",
            text: "Buy headsets because a conference stand looked exciting",
            correctCategoryId: "tool"
          },
          {
            id: "nt3",
            text: "Small shops sell items that have already run out in the stockroom because staff cannot see an accurate count",
            correctCategoryId: "need"
          },
          {
            id: "nt4",
            text: "Start with artificial intelligence and search for a problem afterwards",
            correctCategoryId: "tool"
          },
          {
            id: "nt5",
            text: "Engineers discover a failing machine only after the production line has stopped",
            correctCategoryId: "need"
          },
          {
            id: "nt6",
            text: "Choose drones because a video looked exciting, before anyone describes the depot problem",
            correctCategoryId: "tool"
          }
        ],
        {
          correct:
            "Well sorted. Late results, missing stock counts and late machine warnings are needs. Buying from excitement, or picking a tool before a problem, is technology-first.",
          incorrect:
            "Not quite. A need describes work going wrong. A technology-first choice starts with a product, a conference or a video and leaves the problem until later."
        }
      ),
      mc(
        "week-15-need-or-tool",
        2,
        "Why is 'buy the newest device, then find a problem' a weak order?",
        "Without a clear problem, you cannot tell whether the device helps the sector or simply looks new",
        [
          "The newest device always solves every problem in every sector",
          "A sector need only becomes real after the purchase is made",
          "A conference photo is stronger evidence than a description of the problem"
        ],
        1,
        "Correct. Newness is not a match. You need the problem before you can judge the device.",
        "Not quite. A new device is not automatically useful, a purchase does not create the need, and a photo does not replace the problem."
      )
    ]
  ),

  build(
    "week-15-need-scenario",
    "A hospital trust states a problem",
    "Apply need-first thinking to a hospital trust scenario.",
    "Application",
    5,
    [
      "A hospital trust manager says the trust should buy artificial intelligence this term. Asked why, a ward lead explains that test results sit in different places and the right nurse often sees them too late. No supplier has been chosen. The results problem is the need. Whether artificial intelligence fits it is a later question.",
      "A second manager wants virtual reality headsets because a conference stand looked exciting. That wish does not describe late test results. It is a technology-first idea sitting next to a real need.",
      {
        title: "Separate the two comments",
        text: "Keep the ward lead's problem and the conference wish apart. Only the problem tells you what the research should investigate."
      }
    ],
    [
      mc(
        "week-15-need-scenario",
        1,
        "What is the sector need in this hospital trust scenario?",
        "Test results are hard for the right staff to see in time",
        [
          "The trust must buy headsets because a conference stand looked exciting",
          "The first job is to pick a supplier logo before describing the ward problem",
          "The need is to own the newest label, whatever the wards struggle with"
        ],
        2,
        "Correct. The need is the late, scattered test results. The headset wish and the newest label do not describe that problem.",
        "Not quite. A conference, a logo or a new label is not the ward problem. Staff need to see the right results in time."
      ),
      mc(
        "week-15-need-scenario",
        2,
        "Why is 'buy artificial intelligence first' a weak first step in this scenario?",
        "The problem is clearer than the technology. The team still needs to check whether artificial intelligence fits the results delay",
        [
          "Artificial intelligence is banned in every hospital, so the question is pointless",
          "Sector needs matter in shops and never in healthcare",
          "A conference photo is stronger evidence than the ward lead's account of the delay"
        ],
        1,
        "Correct. Artificial intelligence might be investigated later, but only after the team tests it against the results problem.",
        "Not quite. It is not banned in every hospital, healthcare needs matter, and a conference photo does not outweigh the ward problem."
      )
    ]
  ),

  build(
    "week-15-match-patterns",
    "Match artificial intelligence, sensors and robotics",
    "Match artificial intelligence, Internet of Things sensors and robotics to a clearly described need.",
    "Knowledge check",
    5,
    [
      "Read the job before you name the tool. Artificial intelligence (AI) is software that finds patterns in data and can flag or suggest something for a person to check. The Internet of Things (IoT) is physical objects with sensors that send readings over a network. Robotics is machines that carry out physical tasks, often repeated ones such as moving heavy items.",
      "A tool can be useful in one place and a poor match in another. A robot that moves totes does not review card payments. Soil sensors do not replace a fraud check. Use the detail in the need.",
      {
        title: "One strongest match",
        text: "If the need is physical movement, look at robotics. If the need is a pattern in lots of records, look at artificial intelligence. If the need is a reading from a place or an object, look at sensors on a network."
      }
    ],
    [
      mc(
        "week-15-match-patterns",
        1,
        "A warehouse must move the same heavy totes along a fixed route all day. Managers want machines to do that lifting so staff are not doing it by hand. Which technology matches the need?",
        "Robotics, because machines would carry out the repeated physical movement",
        [
          "Virtual reality only, because a headset moves the totes along the route",
          "Three-dimensional (3D) printing, because a plastic model of a tote replaces the need to move stock",
          "A step-counting wearable, because counting steps moves the heavy totes"
        ],
        3,
        "Correct. The need is repeated physical lifting and moving. Robotics matches that job. A headset, a plastic model or a step count does not move the totes.",
        "Not quite. Virtual reality, a printed model and a step counter do not do the lifting. The match is robotics."
      ),
      mc(
        "week-15-match-patterns",
        2,
        "A bank wants software that studies many past card payments and flags unusual ones for a person to check. It does not need a machine to lift cash. Which technology matches?",
        "Artificial intelligence (AI), because the software looks for unusual patterns and a person still checks the flag",
        [
          "A drone, because flying over the car park reviews card payments",
          "Three-dimensional (3D) printing, because a plastic model of a card spots fraud",
          "Robotics, because a mechanical arm is required to notice an unusual payment"
        ],
        0,
        "Correct. The need is pattern-spotting in payment data, with a person still checking. That is a use of artificial intelligence, not flying, printing or lifting.",
        "Not quite. A drone, a plastic card and a mechanical arm do not review payment patterns. Artificial intelligence is the match."
      ),
      mc(
        "week-15-match-patterns",
        3,
        "A farm wants sensors in the soil that send moisture readings to a dashboard, so staff know which fields need water. Which technology matches?",
        "Internet of Things (IoT) sensors, because the devices measure the field and send the readings over a network",
        [
          "A video game about farming, because entertainment replaces soil readings",
          "Cloud invoicing software that never measures the soil",
          "A virtual reality tour of the farm shop, with no sensors in the fields"
        ],
        2,
        "Correct. The need is a live reading from the field. Internet of Things sensors send that reading. A game, an invoice tool or a shop tour does not measure soil.",
        "Not quite. Games, invoices and a shop tour do not send moisture readings. The match is networked soil sensors."
      )
    ]
  ),

  build(
    "week-15-match-field-tools",
    "Match drones, wearables and 3D printing",
    "Match drones, wearables and three-dimensional printing to a clearly described need.",
    "Knowledge check",
    5,
    [
      "Drones are aircraft without a pilot on board. They can survey a large area from the air, such as fields. Wearables are devices worn on the body that capture something about the person, such as heart rate. Three-dimensional (3D) printing builds a physical object from a digital model, layer by layer, which can include a one-off part.",
      "Again, match the job. An aerial view is not a heart-rate reading. A worn sensor is not a factory for plastic clips. A printed clip is not a survey of crops.",
      {
        title: "Stay with the job",
        text: "Air view: drones. Body measurement shared with a service: wearables. A physical object from a digital model: 3D printing."
      }
    ],
    [
      mc(
        "week-15-match-field-tools",
        1,
        "A farm has large fields. Walking every row to check crop condition takes too long, and the team wants a view from the air. Which technology matches?",
        "Drones, because they can survey the fields from the air",
        [
          "Cloud file storage, because shared documents photograph crops by themselves",
          "A wearable step counter, because steps replace an aerial view",
          "Three-dimensional (3D) printing, because a plastic model of the farm is an aerial survey"
        ],
        1,
        "Correct. The need is an aerial check of large fields. Drones match that job. Files, step counts and a plastic model do not survey the crop.",
        "Not quite. Shared files, a step counter and a printed model do not give an aerial view of the fields. Drones do."
      ),
      mc(
        "week-15-match-field-tools",
        2,
        "A hospital trust wants patients to record heart rate at home between appointments and share those readings with a nurse. Which technology matches?",
        "Wearables, because a worn device can capture heart rate and pass it on",
        [
          "Warehouse robotics, because a lifting arm records heart rate at home",
          "Drones, because flying over a street measures a patient's heart rate",
          "Three-dimensional (3D) printing, because a plastic model replaces live readings"
        ],
        2,
        "Correct. The need is a personal reading taken at home and shared with a nurse. Wearables match. Lifting arms, drones and plastic models do not capture heart rate.",
        "Not quite. Robotics, drones and printed models do not record a patient's heart rate at home. Wearables match this need."
      ),
      mc(
        "week-15-match-field-tools",
        3,
        "A maintenance team needs one plastic clip that the supplier no longer sells. They have a digital model and want a single trial piece before they order a batch. Which technology matches?",
        "Three-dimensional (3D) printing, because it can build a one-off object from a digital model",
        [
          "Drones, because an aerial photo manufactures the clip",
          "Cloud storage, because saving the file on its own creates the physical clip",
          "A heart-rate wearable, because pulse data shapes the plastic part"
        ],
        3,
        "Correct. The need is one physical trial piece from a digital model. 3D printing matches. A photo, a saved file or a pulse reading does not build the clip.",
        "Not quite. Drones, cloud storage and wearables do not manufacture the missing clip. 3D printing is the match."
      )
    ]
  ),

  build(
    "week-15-match-quality",
    "Sound match or poor match",
    "Classify technology ideas as a sound match or a poor match for the stated need.",
    "Classification",
    5,
    [
      "A sound match could help with the job that was described. A poor match may be a real technology used for the wrong job. Virtual reality (VR) can let someone practise a procedure in a headset. It does not move warehouse totes. Internet of Things sensors can report soil moisture. A drone does not hand the same classroom files to every college site.",
      "Cloud computing means using software and files over the internet instead of only on one local computer. Three-dimensional (3D) printing makes objects. Do not treat every new tool as a match for every need.",
      {
        title: "Useful somewhere else",
        text: "Poor match does not mean the technology is useless in the world. It means it does not fit the need in the sentence."
      }
    ],
    [
      classify(
        "week-15-match-quality-q1",
        "Sort each idea as a sound match or a poor match for the need described.",
        [
          { id: "sound", label: "Sound match" },
          { id: "poor", label: "Poor match" }
        ],
        [
          {
            id: "mq1",
            text: "Robotics used to move the same heavy totes along a fixed warehouse route",
            correctCategoryId: "sound"
          },
          {
            id: "mq2",
            text: "A drone used to share the same classroom files between college sites",
            correctCategoryId: "poor"
          },
          {
            id: "mq3",
            text: "Internet of Things soil sensors that send moisture readings from fields",
            correctCategoryId: "sound"
          },
          {
            id: "mq4",
            text: "3D printing used as the way for nurses to rehearse a ward procedure before they meet patients",
            correctCategoryId: "poor"
          },
          {
            id: "mq5",
            text: "Virtual reality used so new staff can practise a procedure in a headset before they meet patients",
            correctCategoryId: "sound"
          },
          {
            id: "mq6",
            text: "A step-counting wearable used to build a missing plastic clip",
            correctCategoryId: "poor"
          }
        ],
        {
          correct:
            "Well sorted. Moving totes, soil readings and headset practice match the tools named. Sharing files by drone, printing a rehearsal of a procedure, and a step counter as a way to make a clip do not.",
          incorrect:
            "Not quite. Ask what the sentence needs done. Physical moving, field readings and safe rehearsal can match robotics, sensors and virtual reality. Drones do not share classroom files, 3D printing does not let nurses rehearse a procedure, and a step counter does not build a clip."
        }
      ),
      mc(
        "week-15-match-quality",
        2,
        "A technology can be a poor match even when it is useful somewhere else. Why?",
        "Usefulness depends on the need in front of you. A strong tool for one job can be a weak tool for a different job",
        [
          "A technology that works in one sector is automatically the best match for every need",
          "Poor match means the technology is illegal to investigate",
          "Only one technology exists, so every need has to use it"
        ],
        2,
        "Correct. Judge the tool against this need. A good tool for another job can still be the wrong investigation here.",
        "Not quite. One success does not fit every need, a poor match is not a legal ban, and more than one technology exists."
      )
    ]
  ),

  build(
    "week-15-match-scenario",
    "Two needs, two matches",
    "Choose the technology that fits each clearly described need.",
    "Application",
    5,
    [
      "A college runs classes on several sites. Teachers cannot rely on files saved only on one classroom computer, because staff and learners need the same software and documents from more than one building. The need is shared access over the internet. Cloud computing provides software and files that way. A drone film of the car park does not.",
      "A hospital trust wants new staff to practise a ward procedure before they do it with patients. Virtual reality (VR) can place that practice in a headset simulation. The trust is not trying to manufacture a plastic clip or to solve the college's file problem. Three-dimensional (3D) printing builds objects. It does not give staff a safe run-through of the procedure.",
      {
        title: "Use only the need you were given",
        text: "Do not import a tool from the other situation. Shared files point to cloud computing. Safe procedure practice points to virtual reality."
      }
    ],
    [
      mc(
        "week-15-match-scenario",
        1,
        "Which technology best matches the college's need to use the same software and documents from more than one site?",
        "Cloud computing, because the software and files are reached over the internet instead of staying on one classroom computer",
        [
          "A drone survey, because filming the car park shares lesson files",
          "Three-dimensional (3D) printing, because plastic models of worksheets replace shared files",
          "Soil sensors, because field moisture gives every site the same documents"
        ],
        0,
        "Correct. The need is shared access across sites. Cloud computing matches. A drone, a plastic worksheet or soil moisture does not move the files.",
        "Not quite. Filming, printing and soil readings do not give every site the same software and documents. Cloud computing does."
      ),
      mc(
        "week-15-match-scenario",
        2,
        "Which technology best matches the need for new staff to practise a ward procedure before they meet patients?",
        "Virtual reality (VR), because a headset simulation lets staff practise the procedure in a safe space",
        [
          "Cloud file storage alone, because a shared folder performs the procedure for them",
          "Three-dimensional (3D) printing, because a plastic name badge replaces procedure practice",
          "A drone, because an aerial photo of the hospital is hands-on practice"
        ],
        3,
        "Correct. The need is safe practice of a procedure. Virtual reality matches. A folder, a badge or an aerial photo does not let staff practise the procedure.",
        "Not quite. Files, printed badges and photos do not provide a practice run of the ward procedure. Virtual reality does."
      )
    ]
  ),

  build(
    "week-15-source-types",
    "Four kinds of source",
    "Distinguish government, industry, provider and news sources.",
    "Knowledge check",
    4,
    [
      "A government or public-body source is an official publication, such as a page on GOV.UK that names the department and the date. It is a strong start for public services, official rules and national figures. It may not describe one company's product in detail.",
      "An industry body represents organisations in a sector, such as a retail or manufacturing association. A technology provider is the company that makes or sells the tool. Its pages tell you what it claims the product does. News, from a newspaper, broadcaster or sector news site, reports events. Separate a reported fact from a columnist's opinion, and always check the date.",
      {
        title: "Use each source for its job",
        text: "Official pages for public context. Industry bodies for sector practice. Provider pages for product claims. News for recent events. None of these replaces the others on its own."
      }
    ],
    [
      mc(
        "week-15-source-types",
        1,
        "A researcher wants an official public description of a UK service, not a company's advert. Which source is the best start?",
        "A government or public-body page, such as a GOV.UK publication that names the department and the date",
        [
          "A newspaper column that gives one writer's opinion and no official figures",
          "A technology provider's product page, treated as if sellers define public services",
          "An industry membership advert, treated as if any logo makes it a government department"
        ],
        2,
        "Correct. For an official public description, start with a named government or public-body source. Opinion, a sales page and a membership advert do a different job.",
        "Not quite. A column, a product page and a membership advert can be useful later. They are not the best start for an official public description."
      ),
      mc(
        "week-15-source-types",
        2,
        "What is a technology provider's website best used for in this research?",
        "To read what the company claims its product can do, before you look for independent evidence",
        [
          "To replace government statistics, because a sales page outranks official data",
          "To prove the whole sector has succeeded with the product, because the homepage says so",
          "To show that an undated personal opinion is the strongest kind of source"
        ],
        1,
        "Correct. A provider site records the claim. It does not, by itself, prove sector-wide success or replace official sources.",
        "Not quite. A sales page does not outrank official data, a homepage slogan is not sector proof, and an undated opinion is not the strongest source."
      )
    ]
  ),

  build(
    "week-15-evidence-or-claim",
    "Evidence, promotion, outdated and opinion",
    "Judge whether a source is usable evidence, promotion, outdated or opinion.",
    "Knowledge check",
    4,
    [
      "Usable evidence says who produced it, carries a date, and gives you something you can check, such as a method or a clear account of what was observed. Promotion is the seller praising its own product. A page can be recent and still be promotion.",
      "Outdated means the source is too old to describe current practice on its own. A 2012 article about classroom technology may describe that year, not practice now. Opinion is a personal view. It can be honest and still lack evidence. 'I feel this is a fad' is not a finding.",
      {
        title: "Four quick tests",
        text: "Who wrote it? When? Is it selling? Does it give a checkable account, or only a feeling or a slogan?"
      }
    ],
    [
      mc(
        "week-15-evidence-or-claim",
        1,
        "A drone company's homepage says 'world-changing results for every farm' and gives no date, no method and no named farm. What is the safest judgement?",
        "It is promotion. It tells you the claim, not independent evidence that the claim is true",
        [
          "It is official government statistics because it mentions farms",
          "It is outdated only because it uses the word drone",
          "It is strong evidence because advertising is not allowed to exaggerate"
        ],
        3,
        "Correct. This is a sales claim without a date, a method or an independent account. Record it as promotion, not as proof.",
        "Not quite. Mentioning farms does not make it official statistics. The word drone does not make it old. A slogan without a method is not strong evidence."
      ),
      mc(
        "week-15-evidence-or-claim",
        2,
        "A learner finds a 2012 news article saying most classrooms do not use shared online files yet, and treats it as a description of practice now. What is the problem?",
        "The article is too old to describe current practice on its own. The sector may have changed since 2012",
        [
          "Any article from 2012 is automatically a government standard for today",
          "Old articles become stronger every year if nobody checks them",
          "The date never matters if the headline sounds confident"
        ],
        0,
        "Correct. 2012 can show what was said then. It is not, by itself, a picture of current classroom practice.",
        "Not quite. Age does not turn an article into today's official standard, and a confident headline does not freeze the sector in 2012."
      )
    ]
  ),

  build(
    "week-15-sort-sources",
    "Sort the source, not the slogan",
    "Classify sources as usable evidence, promotion, outdated or opinion.",
    "Classification",
    5,
    [
      "Sort the source you were given, not the technology it mentions. Official statistics on GOV.UK, with a department and a date, are usable evidence. A recent industry report that explains how it gathered examples is also usable evidence. A seller's undated boast is promotion even if the product is real.",
      "A 2011 page about warehouses is outdated as a picture of current practice. A social media comment that only shares a feeling is opinion. Awards a company gives itself, with no date, stay in promotion.",
      {
        title: "Date is not enough",
        text: "A recent sales page can still be promotion. An old page can still be useful as history. For current sector use, you want a dated account that is not only a slogan or a feeling."
      }
    ],
    [
      classify(
        "week-15-sort-sources-q1",
        "Sort each source.",
        [
          { id: "evidence", label: "Usable evidence" },
          { id: "promotion", label: "Promotion" },
          { id: "outdated", label: "Outdated" },
          { id: "opinion", label: "Opinion" }
        ],
        [
          {
            id: "src1",
            text: "Official statistics on GOV.UK that name the department and the publication date",
            correctCategoryId: "evidence"
          },
          {
            id: "src2",
            text: "A seller homepage that says 'world-changing results for every customer', with no date and no method",
            correctCategoryId: "promotion"
          },
          {
            id: "src3",
            text: "A 2011 web page stating that no UK warehouse uses wireless stock scanners",
            correctCategoryId: "outdated"
          },
          {
            id: "src4",
            text: "A social media comment that says 'I feel cloud computing is only a fad' and gives no evidence",
            correctCategoryId: "opinion"
          },
          {
            id: "src5",
            text: "A recent industry body report that explains how it gathered sector examples and gives its publication date",
            correctCategoryId: "evidence"
          },
          {
            id: "src6",
            text: "An undated provider brochure that only lists awards the company gave itself",
            correctCategoryId: "promotion"
          }
        ],
        {
          correct:
            "Well sorted. Dated official statistics and a dated industry report are usable evidence. Undated sales claims are promotion. A 2011 'nobody does this' page is outdated. A feeling with no evidence is opinion.",
          incorrect:
            "Not quite. Look for who produced it, the date, and whether it is selling or only sharing a feeling. GOV.UK statistics and a method-led industry report are evidence. Seller boasts are promotion. 2011 is too old to stand for current practice. 'I feel' with no support is opinion."
        }
      ),
      mc(
        "week-15-sort-sources",
        2,
        "Why can a recent provider homepage still be a weak source of evidence?",
        "It can be up to date and still be promotion. A recent date does not turn a sales claim into independent evidence",
        [
          "Any homepage with a recent year is automatically government statistics",
          "Promotion becomes evidence if the font is large",
          "A source can only be weak when it was written before 2000"
        ],
        3,
        "Correct. Currency and independence are different tests. A new sales page can still be promotion.",
        "Not quite. A recent year does not make a homepage official statistics, font size does not create evidence, and weak sources are not only old ones."
      )
    ]
  ),

  build(
    "week-15-source-scenario",
    "Choosing sources for a wearable study",
    "Choose how to use public, provider and personal sources in a healthcare scenario.",
    "Application",
    5,
    [
      "A learner is investigating wearables for a hospital trust. Patients might record heart rate at home for a nurse. The learner has three items and no measured result. First, a dated public-body overview of home monitoring in healthcare, naming the body and the year. Second, a wearable seller's homepage saying the device is clinically perfect for every patient, with no method. Third, a friend's social media post saying they do not trust watches.",
      "The public-body overview is the strongest start for sector context. The homepage is still useful if it is labelled as the seller's claim. The friend's post is a personal view, not evidence about the trust.",
      {
        title: "Keep the claim in its box",
        text: "Do not upgrade a slogan into a result. Write 'the seller claims' unless an independent source supports it."
      }
    ],
    [
      mc(
        "week-15-source-scenario",
        1,
        "Which item is the strongest start for evidence about how home monitoring is discussed in healthcare?",
        "The dated public-body overview that names the organisation and the year",
        [
          "The seller homepage slogan that the device is clinically perfect for every patient",
          "The friend's post about not trusting watches",
          "An undated screenshot with no author and no organisation"
        ],
        1,
        "Correct. A dated public-body overview is the strongest start here. The slogan, the friend's feeling and an anonymous screenshot are weaker.",
        "Not quite. A perfect-for-everyone slogan, a personal post and an unnamed screenshot do not outweigh a dated public-body overview."
      ),
      mc(
        "week-15-source-scenario",
        2,
        "How should the learner use the seller's homepage?",
        "As a record of what the seller claims, then look for independent evidence before treating any result as shown",
        [
          "As proof that the device is clinically perfect for every patient",
          "As a government standard, because the page mentions patients",
          "As a reason to copy the slogan into the notes and present it as the learner's own finding"
        ],
        2,
        "Correct. Record the claim and its source. Do not treat the homepage as proof, as a government standard, or as your own words.",
        "Not quite. Mentioning patients does not make a sales page official. Copying the slogan hides the source and overstates the evidence."
      )
    ]
  ),

  build(
    "week-15-paraphrase-check",
    "Paraphrase or copy",
    "Recognise a paraphrase, a close copy and an invented result.",
    "Application",
    5,
    [
      "Classroom source card, written for this exercise and not taken from a live web page: 'A hospital trust fits temperature sensors to medicine fridges and alerts staff when a reading leaves the safe range.'",
      "A paraphrase keeps the meaning and uses your own words. You still record the source. A copy uses the same words, or almost the same words. Changing one word is still too close. Adding a percentage that was not on the card invents evidence.",
      {
        title: "Own words, same meaning",
        text: "Do not add savings, speeds or percentages the source did not give. If you must keep a short phrase, put it in quotation marks and say whose words they are."
      }
    ],
    [
      mc(
        "week-15-paraphrase-check",
        1,
        "Which note is a proper paraphrase of the classroom source card?",
        "The trust uses sensors on medicine fridges that warn staff if the temperature moves outside the safe range",
        [
          "A hospital trust fits temperature sensors to medicine fridges and alerts staff when a reading leaves the safe range",
          "A hospital trust fits temperature sensors to medicine fridges and alerts staff when a reading leaves the safe zone",
          "The trust's sensors cut medicine losses by 63% last year"
        ],
        0,
        "Correct. The meaning is kept and the wording is your own. The other notes copy the card, change only one word, or invent a percentage.",
        "Not quite. The original sentence and the one-word swap are copies. The 63% figure was not on the card, so it is invented evidence."
      ),
      mc(
        "week-15-paraphrase-check",
        2,
        "Why is pasting the original sentence into your notes without quotation marks a problem?",
        "It presents someone else's words as your own. Rewrite them, or mark a quotation, and still record the source",
        [
          "Copying is better because research should hide where the words came from",
          "A paraphrase must add a result that was not in the original",
          "Quotation marks remove the need to say who produced the source"
        ],
        3,
        "Correct. Unmarked copying presents someone else's words as yours. Paraphrase or quote, and keep the source either way.",
        "Not quite. Hiding the source is not good research. Invented results are not paraphrases. Quotation marks do not replace a source."
      )
    ]
  ),

  build(
    "week-15-write-paraphrase",
    "Rewrite a source card",
    "Paraphrase a short classroom source without adding new figures.",
    "Short response",
    6,
    [
      "Classroom source card, written for this exercise: 'A high-street retailer wants staff in small shops to see which sizes are running low before the next delivery, so popular items are less likely to sell out while stock is still in the stockroom.'",
      "The card gives a need. It does not give a sales figure, a cost or a named product brand. Your note should keep that limit.",
      {
        title: "What to produce",
        text: "Use your own words. Then name the organisation type and the sector. Do not copy the card and do not invent a percentage."
      }
    ],
    [
      short(
        "week-15-write-paraphrase-q1",
        "Rewrite the classroom source card in your own words. Keep the same meaning. Name the organisation type and the sector. Do not add results, costs or percentages that are not on the card.",
        "Show that you understood the stock problem rather than copying the sentence. Include the organisation type (a high-street retailer) and the sector (retail). Write at least 220 characters. Paste is disabled.",
        220
      )
    ]
  ),

  build(
    "week-15-research-record",
    "A simple research record",
    "Record an organisation, sector, technology, use, reason, evidence and source.",
    "Short response",
    6,
    [
      "A research record keeps seven fields: organisation, sector, technology, use, reason, evidence and source. Use separates what the technology would do. Reason says why that matters for the work. Evidence says what you actually know, including when you do not yet have a measured result. Source says where the information came from.",
      "Classroom scenario, not a live case: a delivery company in logistics might investigate Internet of Things (IoT) sensors on chilled parcels. The use would be a warning if a parcel becomes too warm on the journey. The reason is that chilled goods need to stay in range, and staff currently find out too late. No improvement figure is given. The source is this classroom scenario.",
      {
        title: "Do not upgrade the scenario",
        text: "Write that this is a possible use to investigate. Do not turn it into a claimed saving, and do not invent a web address."
      }
    ],
    [
      short(
        "week-15-research-record-q1",
        "Write a research record for the chilled-parcel scenario. Use these fields: organisation, sector, technology, use, reason, evidence and source. Make clear that no measured result was given.",
        "Cover all seven fields in your own words. Organisation: a delivery company. Sector: logistics. Technology: Internet of Things sensors. Say the evidence is a possible use, not a proven result. Write at least 280 characters. Paste is disabled.",
        280
      )
    ]
  ),

  build(
    "week-15-reference-fields",
    "Basic reference fields",
    "Check whether a note includes who, what, when, source type and paraphrase.",
    "Application",
    5,
    [
      "A basic reference at this level needs five fields: who produced it (a person or an organisation), a title or short description, a date, the source type, and a note that you paraphrased or quoted. Source types include government or public body, industry body, technology provider and news.",
      "A slogan, a smile, or the single word internet does not carry those fields. Adding a percentage that was not in the source makes the note look detailed and makes it less honest.",
      {
        title: "Enough to find it again",
        text: "Someone else should be able to see who said it, what it was, when it was published, what kind of source it was, and that the wording is yours or a marked quotation."
      }
    ],
    [
      mc(
        "week-15-reference-fields",
        1,
        "Which note is complete enough for a basic reference?",
        "Public health body, overview of home heart-rate monitoring, dated this year, public-body web page, paraphrased in my own words",
        [
          "Wearables are amazing, with no author, no date and no source type",
          "A copied seller slogan, no date, no organisation, plus a claim that errors fell by 80%",
          "Robotics, the internet, with no producer, no date and no note about your own words"
        ],
        2,
        "Correct. The strong note names the producer, the description, the date, the source type and the paraphrase. The others miss those fields or invent a figure.",
        "Not quite. Praise, a copied slogan with an invented 80%, and the word internet do not make a basic reference."
      ),
      mc(
        "week-15-reference-fields",
        2,
        "A learner writes 'Robotics page, internet.' Which judgement is best?",
        "The note is missing who produced it, a clear description, a date, and whether the words were paraphrased or copied",
        [
          "The word internet replaces the need for a producer, a date and a description",
          "The note should add a percentage that was not in the source so it looks more detailed",
          "Capital letters on a slogan are a full reference on their own"
        ],
        1,
        "Correct. 'Robotics page, internet' cannot be found again or checked. Add the producer, description, date, source type and paraphrase note.",
        "Not quite. The word internet, an invented percentage or capital letters do not fill the missing reference fields."
      )
    ]
  ),

  build(
    "week-15-investigate-health",
    "Investigate a hospital trust scenario",
    "Write a structured note about sensors in a hospital trust.",
    "Short response",
    6,
    [
      "Classroom scenario: a hospital trust in healthcare wants a warning when a medicine fridge moves outside the safe temperature range. Staff currently find some problems on a later check. A technology worth investigating is Internet of Things (IoT) temperature sensors that could alert staff. This is a possible match, not a measured saving. No percentage is given.",
      "Starting sources, as types rather than invented pages: a dated public-body health overview for sector context, and a technology provider page only for what a sensor product claims to do. The provider page would be promotion until an independent source supports a result.",
      {
        title: "Stay inside the scenario",
        text: "Use the trust, the fridge problem and the sensor idea. Do not invent a web address, a brand result or a reduction in waste."
      }
    ],
    [
      short(
        "week-15-investigate-health-q1",
        "Using only this classroom scenario, write a research note. Include the sector, the organisation, the need, the technology, why it is worth investigating, and two source types you would start with. Say what the provider page would not prove on its own.",
        "Cover sector, organisation, need, technology, reason, and two source types. State that no measured result was supplied. Write at least 320 characters. Paste is disabled.",
        320
      )
    ]
  ),

  build(
    "week-15-investigate-retail",
    "Investigate a high-street retail scenario",
    "Complete a research record for stock sensors in a high-street retailer.",
    "Short response",
    6,
    [
      "Classroom scenario: a high-street retailer in the retail sector has small shops where staff cannot see an accurate stock count. Items sell out on the shelf while stock is still in the stockroom. Internet of Things (IoT) sensors or stock-count devices that report what is left are worth investigating. No sales figure is given.",
      "A provider advert might say the devices 'end stock problems for every shop'. That sentence is a claim. It is not evidence that this retailer would get that result.",
      {
        title: "Seven fields again",
        text: "Organisation, sector, technology, use, reason, evidence, source. Evidence here means 'possible use in a classroom scenario', not a proven outcome."
      }
    ],
    [
      short(
        "week-15-investigate-retail-q1",
        "Write a seven-field research record for this retail scenario, using Internet of Things stock sensors as the technology. Then explain why a provider advert would not, on its own, prove the outcome for this retailer.",
        "Use organisation, sector, technology, use, reason, evidence and source. Make the advert point in your own words, without copying a slogan and without adding a percentage. Write at least 320 characters. Paste is disabled.",
        320
      )
    ]
  ),

  build(
    "week-15-repair-a-note",
    "Repair a weak research note",
    "Rewrite a promotional, copied and undated note as a careful research record.",
    "Short response",
    6,
    [
      "Weak note, written badly on purpose: 'Every farm doubles profit with drones. Copied line: drones double every farm. No date. No named farm. The homepage said so.'",
      "A better note investigates a farm in agriculture that might use drones to check crop condition across large fields, because walking every row is too slow. 'Doubles every farm' stays a promotional claim with no date and no named farm. It is not evidence. You would next look for a dated public or industry source, and you would read a provider page only for product claims.",
      {
        title: "Repair, do not decorate",
        text: "Do not invent a new percentage to replace the old one. Say the claim is unchecked, name the missing date, and paraphrase the real need."
      }
    ],
    [
      short(
        "week-15-repair-a-note-q1",
        "Rewrite the weak note as a careful research record about a farm investigating drones to check crops. Include the sector, the organisation type, the use, the reason, what is wrong with the profit claim, and which source types you would open next. Do not invent a new figure.",
        "Treat 'doubles every farm' as an undated promotional claim, not as a result. Use your own words. Name agriculture, a farm, drones, the crop-check need, and at least two source types. Write at least 320 characters. Paste is disabled.",
        320
      )
    ]
  ),

  build(
    "week-15-compare-matches",
    "Compare two technologies for one depot problem",
    "Explain which of two technologies is the stronger investigation for blocked loading bays.",
    "Short response",
    6,
    [
      "Classroom scenario: a delivery company in logistics has blocked loading bays. Vans wait, and managers hear about the blockage too late. They need to know, during the day, which bay is blocked.",
      "Idea A is drones that film the depot yard once a day. Idea B is Internet of Things (IoT) sensors on loading-bay doors that record when a bay is blocked. The once-a-day film can show the yard at one moment. It is a weaker match for a problem that changes during the day and needs a specific bay. The door sensors match that timing more closely. This is a reason to investigate sensors first, not a measured result.",
      {
        title: "Source types, not fake results",
        text: "Name two source types you would open, such as an industry logistics source and a technology provider page. Say what each is useful for. Do not invent a time saved or a web address."
      }
    ],
    [
      short(
        "week-15-compare-matches-q1",
        "Which technology would you investigate first for this bay problem, and why? Explain why the other idea is a weaker match. Name two source types you would start with and what each is useful for.",
        "Use the timing in the scenario: managers need to know during the day which bay is blocked. Do not claim a percentage improvement. Write at least 320 characters. Paste is disabled.",
        320
      )
    ]
  ),

  build(
    "week-15-reflection",
    "Plan an investigation",
    "Choose a sector, an organisation and two technologies to investigate, with reasons and starting source types.",
    "Reflection",
    8,
    [
      "This is formative practice. It plans an investigation. It is not a finished research task and it is not official assignment evidence. There is no model answer to copy.",
      "Choose one sector, such as healthcare, retail, games, education, manufacturing, logistics, agriculture or finance. Choose one organisation you know, or a clearly described type such as a hospital trust, a high-street retailer, a games studio, a college, a factory, a delivery company, a farm or a bank. Choose two technologies worth investigating. For each one, name a need it might address and why it is worth a closer look.",
      {
        title: "Plan, do not pretend to finish",
        text: "Name two source types you would open first and what each is useful for. Say what you would not treat as proof yet, such as an undated advert. Do not invent figures or web addresses."
      }
    ],
    [
      reflection(
        "week-15-reflection-q",
        "Select a sector and an organisation. Name two technologies worth investigating. For each technology, explain the need it might address and why it is worth investigating. Name the source types you would start with, what each is useful for, and what you would not treat as proof yet.",
        500,
        "Sentence starters: The sector I chose is... The organisation is... The first technology is... The need it might address is... It is worth investigating because... A starting source type is... It would help me see... The second technology is... The need it might address is... It is worth investigating because... A starting source type is... I would not treat this as proof yet... Write at least 500 characters. Paste is disabled."
      )
    ]
  )
];

const activityIds = week15Activities.map((item) => item.id);

if (activityIds.length !== 25 || new Set(activityIds).size !== 25) {
  console.error(`Expected 25 unique week-15 activities, found ${activityIds.length}.`);
  process.exit(1);
}
if (!activityIds.every((id) => id.startsWith("week-15-"))) {
  console.error("All week-15 activity IDs must start with week-15-.");
  process.exit(1);
}

const expectedActivityTypes = {
  "Knowledge check": 9,
  Classification: 4,
  Application: 5,
  "Short response": 6,
  Reflection: 1
};
const activityTypeCounts = {};
for (const act of week15Activities) {
  const activityType = act.metadata.activityType;
  activityTypeCounts[activityType] = (activityTypeCounts[activityType] || 0) + 1;
}
for (const [activityType, expected] of Object.entries(expectedActivityTypes)) {
  if (activityTypeCounts[activityType] !== expected) {
    console.error(
      `Expected ${expected} activities of type ${activityType}, found ${activityTypeCounts[activityType] || 0}.`
    );
    process.exit(1);
  }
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

const studentText = learnerStrings(week15Activities).join("\n");
const forbidden = [
  ["em dash", /\u2014/],
  ["en dash", /\u2013/],
  ["AC code", /AC\s*\d/i],
  ["learning outcome code", /\bLO\s*\d/i],
  ["Oakfield", /Oakfield/i],
  ["assignment-ready claim", /model answer to copy:/i],
  ["invented web address", /https?:\/\/|www\./i],
  [
    "curriculum-awareness question",
    /\b(main focus of (this )?week|focus of this week|what (will )?you learn (in|this)|which (assessment|learning)|assessment criterion|which week (numbers|did)|covered last week)\b/i
  ]
];
for (const [label, pattern] of forbidden) {
  if (pattern.test(studentText)) {
    console.error(`Learner copy contains forbidden pattern: ${label}`);
    process.exit(1);
  }
}

const blockIds = [];
const positions = [];
for (const act of week15Activities) {
  let questionCount = 0;
  for (const b of act.blocks) {
    blockIds.push(b.id);
    if (["single-choice", "classification", "short-response", "reflection"].includes(b.type)) {
      questionCount += 1;
    }
    if (b.type === "single-choice") {
      const options = b.content.options || [];
      if (options.length !== 4) {
        console.error(`${b.id} should have 4 options, found ${options.length}`);
        process.exit(1);
      }
      if (new Set(options.map((option) => option.label)).size !== options.length) {
        console.error(`${b.id} repeats an option label`);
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
    if (b.type === "classification" && b.content.feedback.correct === b.content.feedback.incorrect) {
      console.error(`${b.id} repeats the same classification feedback`);
      process.exit(1);
    }
  }
  if (questionCount < 1) {
    console.error(`${act.id} has no question block`);
    process.exit(1);
  }
}
if (new Set(blockIds).size !== blockIds.length) {
  console.error("Duplicate block ids in week 15.");
  process.exit(1);
}
for (const letter of ["a", "b", "c", "d"]) {
  if (!positions.includes(letter)) {
    console.error(`Correct answers never use option ${letter}.`);
    process.exit(1);
  }
}

const requiredIdeas = [
  [/hospital trust is one organisation/i, "sector versus organisation"],
  [/before it names a technology/i, "need before technology"],
  [/paraphrase/i, "paraphrase"],
  [/promotion/i, "promotion versus evidence"],
  [/GOV\.UK/i, "government source"],
  [/Internet of Things/i, "Internet of Things"],
  [/virtual reality/i, "virtual reality"],
  [/three-dimensional \(3D\) printing/i, "3D printing"],
  [/your own words/i, "own words"]
];
for (const [pattern, label] of requiredIdeas) {
  if (!pattern.test(studentText)) {
    console.error(`Missing required research idea: ${label}`);
    process.exit(1);
  }
}

const activitiesPath = path.join(ROOT, "activities.json");
const existing = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const preservedIds = existing.filter((item) => !String(item.id || "").startsWith("week-15-")).map((item) => item.id);
const withoutWeek15 = existing.filter((item) => !String(item.id || "").startsWith("week-15-"));
if (preservedIds.length !== withoutWeek15.length) {
  console.error("Refusing to rewrite existing activities.");
  process.exit(1);
}
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek15, ...week15Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-15-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-15-session",
    "0.1.0",
    {
      title: "Week 15 session",
      kind: "session",
      summary:
        "One 1.5-hour session on researching emerging technologies within a sector, including sector needs, matching technologies, judging sources and recording evidence.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-15", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-15");
weeks.push(
  envelope(
    "lp.content.week",
    "week-15",
    "0.1.0",
    {
      teachingWeek: 15,
      title: "Researching Emerging Technologies Within a Sector",
      status: "planned",
      professionalPractice: "Research the use of emerging technologies within a sector",
      route: "week-15/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-15-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-15")) curriculum.relationships.weeks.push("week-15");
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
pkg.version = "0.3.52";
fs.writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`);

const typeCounts = {};
let questionBlocks = 0;
let classificationItems = 0;
for (const act of week15Activities) {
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
      activityTypes: activityTypeCounts,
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
