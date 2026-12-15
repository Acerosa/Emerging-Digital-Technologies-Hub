#!/usr/bin/env node
"use strict";

/**
 * Author Week 17: Impacts of emerging technologies.
 * Internal mapping: learning outcome LO2, assessment criterion AC2.3
 * (impacts on employees, customers and organisations, with balanced recommendations).
 * Criterion codes stay in this comment and are not written into learner-facing copy.
 *
 * Regenerates week-17 activities, session, week row and package.json.
 * Only week-17-* activities and the week-17 session/week rows are replaced.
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


const week17Activities = [
  build(
    "week-17-starter",
    "A change is felt by people",
    "Introduce impact as the change people and organisations experience when a technology is used.",
    "Starter",
    5,
    [
      "A feature is what a technology can do. A use is how someone applies it. An impact is the change that follows for people or for the organisation. Installing a self-checkout is not, by itself, an impact. Shorter queues for some shoppers, a different job for cashiers, and complaints from customers who cannot use the machine are impacts.",
      {
        title: "Who feels the change?",
        text: "When you explain impact, name the group. Employees, customers and the organisation can feel the same project differently."
      }
    ],
    [
      mc(
        "week-17-starter",
        1,
        "Harbour Lane Retail installs self-checkouts. Which statement describes an impact rather than only a feature?",
        "Some cashiers now help customers who get stuck, while some shoppers finish faster and others cannot complete a purchase alone",
        [
          "A self-checkout includes a scanner, a screen and a payment reader",
          "Self-checkout is a type of retail technology",
          "The shop bought the machines from a technology supplier"
        ],
        1,
        "Correct. Impact is the change for staff and shoppers, not the parts list or the purchase.",
        "Not quite. Features and purchases describe the tool. Impact describes what changes for people."
      )
    ]
  ),

  build(
    "week-17-six-ideas",
    "Feature, use, benefit, drawback, risk, impact",
    "Separate six ideas that are often collapsed into one vague claim.",
    "Teaching",
    7,
    [
      "A feature is what the technology can do. A connected sensor can measure fridge temperature. A use is the action: clinic staff watch the reading. A benefit is a helpful result: fewer spoiled medicines. A drawback is a downside that comes with the use: someone must answer the alerts, which takes time.",
      "A risk is a possible harm that might happen, such as a faulty sensor sending a misleading reading. An impact is the wider change: nurses change their morning routine, patients receive safer storage, and the clinic depends on the sensor supplier. A benefit is one kind of impact. It is not the whole story.",
      {
        title: "Possible is not the same as certain",
        text: "A drawback is part of using the system. A risk might happen. Do not write a risk as if it has already happened, and do not ignore it because it is not guaranteed."
      }
    ],
    [
      mc(
        "week-17-six-ideas",
        1,
        "Which sentence is a risk of medicine-fridge sensors, not a feature or a benefit?",
        "A faulty sensor might show a safe temperature when the fridge is too warm, so staff could trust the wrong reading",
        [
          "The sensor can measure temperature",
          "Staff may waste less medicine if they act on a genuine warm-fridge alert",
          "The clinic bought four sensors for the pharmacy"
        ],
        0,
        "Correct. A misleading reading is a possible harm. Measuring temperature is a feature. Less waste is a benefit.",
        "Not quite. Separate what the sensor can do, a good result, and a harm that might happen."
      ),
      short(
        "week-17-six-ideas-write",
        "Using the medicine-fridge sensors, write one feature, one use, one benefit, one drawback, one risk, and one impact on staff. Label each part.",
        "Use six short labelled sentences. At least 220 characters. Do not invent failure rates.",
        220
      )
    ]
  ),

  build(
    "week-17-sort-ideas",
    "Sort the six ideas",
    "Classify statements as feature, use, benefit, drawback, risk or impact.",
    "Classification",
    6,
    [
      "The words are close together in everyday speech. Sorting them makes a later recommendation clearer, because you can say what is helpful, what is difficult, and what might go wrong."
    ],
    [
      classify(
        "week-17-sort-ideas-sort",
        "Sort each statement about wearable heart-rate alerts.",
        [
          { id: "feature", label: "Feature" },
          { id: "use", label: "Use" },
          { id: "benefit", label: "Benefit" },
          { id: "drawback", label: "Drawback" },
          { id: "risk", label: "Risk" },
          { id: "impact", label: "Impact" }
        ],
        [
          { id: "s1", text: "The wearable can record heart rate", correctCategoryId: "feature" },
          { id: "s2", text: "A nurse checks the morning alerts before clinic calls", correctCategoryId: "use" },
          { id: "s3", text: "Staff can notice a worrying change sooner than at the next visit", correctCategoryId: "benefit" },
          { id: "s4", text: "Reviewing alerts adds a task to an already busy morning", correctCategoryId: "drawback" },
          { id: "s5", text: "A poor reading might cause an unnecessary urgent call", correctCategoryId: "risk" },
          { id: "s6", text: "The clinic changes its morning routine and depends on patients wearing the device", correctCategoryId: "impact" }
        ],
        {
          correct: "Well sorted. Feature, use, benefit, drawback, risk and impact are different claims.",
          incorrect: "Not quite. Ask whether the statement is a capability, an action, a good result, a built-in downside, a possible harm, or a wider change."
        }
      )
    ]
  ),

  build(
    "week-17-several-groups",
    "One change, several groups",
    "Explain how a single technology change can affect employees, customers and the organisation at once.",
    "Teaching",
    6,
    [
      "Self-checkout at Harbour Lane is one project with several impacts. Some customers leave faster when the shop is quiet. Cashiers spend less time scanning every item and more time fixing errors, checking age-restricted goods, and helping people who cannot use the screen. The retailer may need fewer people on scanning, but it also needs staff who can support the machines, and it may face complaints if no staffed till is open.",
      "A balanced note names more than one group. Praising the queue and ignoring the customer who cannot use the machine is incomplete."
    ],
    [
      mc(
        "week-17-several-groups",
        1,
        "Which account of self-checkout is the most balanced?",
        "Some shoppers are faster, some need a staffed till, cashiers' tasks change, and the shop must handle both the saving and the complaints",
        [
          "Every customer is quicker and no employee is affected in any way",
          "The only impact is the colour of the new machines",
          "Self-checkout has impacts only for the technology supplier, not for the shop"
        ],
        2,
        "Correct. One project can help some people, hinder others, and change staff tasks.",
        "Not quite. Include customers who struggle as well as customers who are faster, and include staff."
      ),
      short(
        "week-17-several-groups-write",
        "Choose self-checkout or home health monitoring. Describe one impact on employees, one on customers or patients, and one on the organisation.",
        "Three labelled impacts, each naming the group. At least 200 characters.",
        200
      )
    ]
  ),

  build(
    "week-17-employee-tasks",
    "How employees' tasks change",
    "Explain task change for staff when emerging technology takes on part of the work.",
    "Teaching",
    6,
    [
      "Employees often feel impact first in the shape of the working day. A robot may take the heaviest lifts in a warehouse, so pickers do more checking, exception handling and machine supervision. An artificial intelligence (AI) assistant may draft a customer reply, so the adviser edits the draft and deals with the angry or unusual cases.",
      "Task change can be a benefit, a drawback, or both. Less heavy lifting can protect bodies. More screen alerts can make the day more interrupted. Say which tasks grow and which shrink."
    ],
    [
      mc(
        "week-17-employee-tasks",
        1,
        "A warehouse robot takes repetitive heavy lifts. Which employee impact is the most realistic?",
        "Some heavy lifting shrinks, while supervision, checking and exception handling grow for the people who remain on the task",
        [
          "Every warehouse job in the country ends on the day the robot arrives",
          "Staff tasks stay identical because robots cannot change a process",
          "The only change is that staff must stop wearing safety boots"
        ],
        3,
        "Correct. Describe the tasks that shrink and the tasks that grow. Do not jump to a whole industry disappearing.",
        "Not quite. Impact on employees is about how the work changes, including new checking and supervision."
      ),
      short(
        "week-17-employee-tasks-write",
        "Describe how one employee's day could change after a named technology is introduced. Include one task that may shrink and one that may grow.",
        "Name the role, the technology, a shrinking task, and a growing task. At least 180 characters.",
        180
      )
    ]
  ),

  build(
    "week-17-employee-jobs",
    "Jobs, displacement and training",
    "Explain why automation can displace tasks without meaning every employee becomes unemployed.",
    "Teaching",
    7,
    [
      "Some tasks can disappear. If a person's whole job is that one task, their role is at risk. That risk is real and should be stated honestly. It is not the same as claiming every employee will lose their job, or that new technology always creates enough new work on its own.",
      "Whether people stay depends on decisions: training for the new tasks, time to learn, and whether the organisation designs roles that include supervision, maintenance, customer help and exception handling. A careful explanation separates task displacement from automatic unemployment, and it does not pretend there is no risk.",
      {
        title: "Say the risk and the decision",
        text: "Name which tasks are at risk. Then say what would need to happen, such as retraining, if people are to move into the new work."
      }
    ],
    [
      mc(
        "week-17-employee-jobs",
        1,
        "Which statement about warehouse automation is the fairest?",
        "Repetitive lifting tasks may shrink and some roles are at risk, but unemployment is not automatic if people are trained for supervision, maintenance and exceptions",
        [
          "Automation always makes every worker unemployed within a week",
          "Automation never affects jobs, pay or tasks in any organisation",
          "New robots guarantee a promotion for every employee without training"
        ],
        0,
        "Correct. State the real task risk and the training decision. Avoid both 'everyone is unemployed' and 'nobody is affected'.",
        "Not quite. Task loss is a real risk. It is not a guarantee that every job ends, and it is not nothing."
      ),
      short(
        "week-17-employee-jobs-write",
        "A manager says, 'The new system means nobody here will be affected.' Rewrite this as a fairer employee impact, including a task that could shrink, a task that could grow, and why training matters.",
        "Include a risk, a possible new task, and training. At least 200 characters. Do not promise that every job is safe or that every job ends.",
        200
      )
    ]
  ),

  build(
    "week-17-employee-conditions",
    "Safety, remote work and monitoring",
    "Explain employee impacts beyond the task list: safety, flexibility and being monitored.",
    "Teaching",
    6,
    [
      "Robots can reduce some injuries by taking heavy or repetitive handling. They also create new safety needs: exclusion zones, emergency stops, and training so people know how to work beside the machine.",
      "Cloud tools can let some staff work away from the site. That can help with travel and caring responsibilities. It can also blur home and work time, and it only helps people whose job and home setup allow it.",
      "Location or activity monitoring can help a logistics firm see deliveries. If tracking continues during breaks, or if productivity scores are used without explanation, staff can feel distrusted. A fair use has a clear work purpose, a limit, and notice to employees."
    ],
    [
      mc(
        "week-17-employee-conditions",
        1,
        "Which employee impact of warehouse robotics covers both safety gain and a new duty?",
        "Heavy lifting may fall, but staff need training and clear safety rules for working beside the robot",
        [
          "Robots remove every safety rule because machines cannot cause harm",
          "Safety training is only for customers in the car park",
          "The only safety impact is a new logo on the high-visibility jacket"
        ],
        1,
        "Correct. Less heavy lifting can help, and new safety routines are part of the impact.",
        "Not quite. Include the possible injury reduction and the new safety responsibilities."
      ),
      mc(
        "week-17-employee-conditions",
        2,
        "Northline tracks van location during deliveries. Which impact on drivers is the most balanced?",
        "Tracking can help prove deliveries and support routing, but tracking outside the agreed work purpose can feel intrusive and damage trust",
        [
          "Location tracking has no effect on drivers because only customers can see a map",
          "Any tracking is automatically illegal, so the impact cannot be discussed",
          "Drivers always prefer to be tracked on breaks, with no possible drawback"
        ],
        2,
        "Correct. State the operational use and the trust impact if tracking goes beyond the job.",
        "Not quite. Drivers are affected. The impact can be useful for deliveries and harmful if it is excessive."
      )
    ]
  ),

  build(
    "week-17-employee-write",
    "Write an employee impact",
    "Explain employee impacts of one technology, including tasks, risk and a response.",
    "Application",
    8,
    [
      "Choose a role you can describe: cashier, warehouse operative, nurse, driver, designer, adviser, or another role. Link the impact to a named technology use, not to technology in general."
    ],
    [
      short(
        "week-17-employee-write-write",
        "Explain the impact of one emerging technology on employees in a named role. Include a task change, one benefit, one risk or drawback, and one way the organisation could support staff.",
        "Include role, technology, task change, benefit, risk or drawback, and support such as training. At least 230 characters.",
        230
      )
    ]
  ),

  build(
    "week-17-customer-benefits",
    "Speed, convenience and personalisation",
    "Explain positive customer impacts without treating them as automatic for every customer.",
    "Teaching",
    6,
    [
      "Customers may get a faster service, a purchase from home, or suggestions that save searching. Personalisation means the service uses information about that customer, such as previous orders, to shape what they see.",
      "A faster service is a benefit only for the customers who can use it. A suggestion is helpful when it is relevant and easy to ignore. It is a drawback when it hides other choices or uses data the customer did not expect to be used in that way."
    ],
    [
      mc(
        "week-17-customer-benefits",
        1,
        "Which customer impact of product recommendations is the most precise?",
        "Some shoppers find a relevant product sooner, while others may see a narrow set of suggestions or be uncomfortable about how their data was used",
        [
          "Every customer receives a perfect product match and nobody has a privacy concern",
          "Recommendations only affect the retailer's logo, not the shopper",
          "Personalisation means the shop guesses with no data of any kind"
        ],
        3,
        "Correct. Convenience for some shoppers can sit beside narrow choice or privacy discomfort.",
        "Not quite. State the possible convenience and a customer downside. Do not claim perfection for everyone."
      ),
      short(
        "week-17-customer-benefits-write",
        "Describe one positive customer impact of a named technology use, then one reason that impact might not be felt by every customer.",
        "Include the use, who benefits, and who might not. At least 180 characters.",
        180
      )
    ]
  ),

  build(
    "week-17-digital-exclusion",
    "Digital exclusion and access",
    "Explain digital exclusion and how design choices affect who can use a service.",
    "Teaching",
    7,
    [
      "Digital exclusion means a person cannot take part fully in a service that depends on digital technology. Reasons include the cost of a device or data, poor broadband, low confidence, a disability barrier, or no other way to get help.",
      "Accessibility features can reduce some barriers. Captions, text that can be resized, and compatibility with a screen reader help some disabled customers. They do not remove every barrier. An app-only booking system still excludes someone with no smartphone, even if the app has good captions.",
      {
        title: "Keep another route open",
        text: "A service that is only digital can be convenient for many people and excluding for others. A staffed phone line, a till, or an in-person option is part of the impact story."
      }
    ],
    [
      mc(
        "week-17-digital-exclusion",
        1,
        "Riverside College moves course enrolment to an app only. Which customer or learner impact is the most accurate?",
        "Confident smartphone users may enrol quickly, but learners without a suitable device, data or confidence can be shut out of the course",
        [
          "App-only enrolment includes every learner equally because apps are free of barriers",
          "Digital exclusion only applies to employees, never to learners or customers",
          "Captions on a video automatically solve the lack of a smartphone"
        ],
        0,
        "Correct. Speed for some learners can exclude others if there is no alternative route.",
        "Not quite. App-only design helps people who can use the app and excludes people who cannot."
      ),
      short(
        "week-17-digital-exclusion-write",
        "Explain digital exclusion using one service example. Name two different reasons a person might be excluded, and one practical alternative the organisation could keep.",
        "Include the service, two barriers, and one alternative route. At least 200 characters.",
        200
      )
    ]
  ),

  build(
    "week-17-customer-limits",
    "Privacy and less human contact",
    "Explain customer impacts of data use and of losing a person to talk to.",
    "Teaching",
    6,
    [
      "Many convenient services collect data. A delivery map uses location. A recommendation uses purchase history. A chatbot stores the question. Customers may accept this for a clear purpose. Impact becomes negative when data is used more widely than they expect, kept for longer than needed, or difficult to challenge when it is wrong.",
      "Less human contact can suit a simple request, such as checking an opening time. It is a drawback when the problem is sensitive, complicated, or when the customer cannot use the digital route. A chatbot that cannot pass the person to a member of staff turns a convenience into a barrier."
    ],
    [
      mc(
        "week-17-customer-limits",
        1,
        "Fairway Credit Union uses a chatbot for balance questions and says complex disputes must go to an adviser. Which customer impact is the strongest reading?",
        "Simple queries can be quicker, but customers with a dispute or who cannot use the chat still need a staffed route",
        [
          "A chatbot removes any need to protect customer data",
          "Every customer prefers never to speak to a person, including during fraud disputes",
          "Human contact has no value once any digital tool exists"
        ],
        1,
        "Correct. Separate quick routine queries from complex cases and from people who need another route.",
        "Not quite. Convenience for simple questions does not remove privacy duties or the need for a person in harder cases."
      ),
      short(
        "week-17-customer-limits-write",
        "Choose recommendations, delivery tracking, or a customer chatbot. Explain one privacy or human-contact impact on customers, and one way the organisation could reduce the harm.",
        "Name the use, the customer impact, and a practical reduction of harm. At least 190 characters.",
        190
      )
    ]
  ),

  build(
    "week-17-customer-sort",
    "Helpful impact or customer concern",
    "Classify customer effects as helpful access or as exclusion, privacy or loss of human help.",
    "Classification",
    6,
    [
      "A customer impact can be positive and still have a paired concern. Sort the statement in front of you, not the technology's reputation."
    ],
    [
      classify(
        "week-17-customer-sort-sort",
        "Sort each customer effect.",
        [
          { id: "helpful", label: "Helpful customer impact" },
          { id: "concern", label: "Customer concern" }
        ],
        [
          { id: "k1", text: "A shopper with a small basket pays and leaves without a long queue", correctCategoryId: "helpful" },
          { id: "k2", text: "A customer with no smartphone cannot book because the service is app-only", correctCategoryId: "concern" },
          { id: "k3", text: "Captions let a deaf viewer follow a product demonstration", correctCategoryId: "helpful" },
          { id: "k4", text: "Location data collected for a delivery is later used for adverts the customer did not expect", correctCategoryId: "concern" },
          { id: "k5", text: "A relevant spare-part suggestion saves a repair visit", correctCategoryId: "helpful" },
          { id: "k6", text: "No staffed till is open, so a customer who cannot use the screen cannot pay", correctCategoryId: "concern" }
        ],
        {
          correct: "Good sorting. Speed, captions and relevant help can benefit customers. Exclusion and unexpected data use are concerns.",
          incorrect: "Not quite. Ask whether the customer can complete the task more easily, or whether they are shut out, surprised by data use, or left without help."
        }
      )
    ]
  ),

  build(
    "week-17-org-operations",
    "Productivity, cost and competition",
    "Explain organisational impacts of working faster, spending differently and responding to competitors.",
    "Teaching",
    6,
    [
      "Organisations often adopt technology because rivals can serve customers faster or because delays are expensive. A tracking system may help Northline give clearer delivery updates. A robot may help Brampton Components keep a line running. Those are organisational impacts when the service, the output, or the ability to compete actually changes.",
      "The same project can add cost and disruption while people learn it. A gain in productivity is an impact to test, not a slogan. You do not need a financial formula to say who would notice the change: customers waiting for parcels, staff on the line, or a competitor who already offers the update."
    ],
    [
      mc(
        "week-17-org-operations",
        1,
        "Which organisational impact is explained rather than only hoped for?",
        "If dispatchers use live traffic data, Northline may reroute vans and give customers fewer missed windows, while staff need time to learn the new screen",
        [
          "Any new technology automatically makes an organisation the market leader",
          "Competition never influences technology decisions",
          "Productivity rises even if nobody uses the system after it is installed"
        ],
        2,
        "Correct. Link a real use to a service change, and include the learning cost for the organisation.",
        "Not quite. Organisational impact depends on use. It is not automatic leadership, and unused systems do not change output."
      ),
      short(
        "week-17-org-operations-write",
        "Explain one organisational impact of a technology you already understand. Include a possible operational gain and one cost or disruption the organisation would feel. Do not invent money figures.",
        "Name the organisation type, the use, a gain, and a disruption. At least 190 characters.",
        190
      )
    ]
  ),

  build(
    "week-17-org-dependence",
    "Training burden and supplier dependence",
    "Explain how an organisation can become dependent on training effort and on a supplier.",
    "Teaching",
    6,
    [
      "A system that staff cannot operate is an organisational weakness, even if the feature list is impressive. Training takes people away from customers and production. If only one or two employees understand the system, the organisation is fragile when they are away.",
      "Vendor dependence means the organisation relies on a supplier for updates, repairs, data access or price changes, and would struggle to leave. A clinic that can no longer read patient alerts if one platform is switched off is dependent. Dependence is not automatically a reason to reject the tool. It is an impact to name, with a question about contracts, data export and what happens during an outage."
    ],
    [
      mc(
        "week-17-org-dependence",
        1,
        "Meadowbank Hospital can only view home-monitoring alerts inside one supplier's platform, and it cannot export the history. Which organisational impact is this?",
        "Supplier dependence: the hospital would struggle to change provider or recover alerts if the platform stopped",
        [
          "A feature list with no organisational consequence",
          "Proof that no training is required for nurses",
          "A guarantee that the supplier will never raise prices or have an outage"
        ],
        3,
        "Correct. Being locked to one platform, without a way to take the history, is supplier dependence.",
        "Not quite. This is about the hospital's reliance on the supplier, not a claim that the contract is risk-free."
      )
    ]
  ),

  build(
    "week-17-org-trust",
    "Security, legal duties and reputation",
    "Explain organisational impacts when systems fail, data is mishandled, or people are treated unfairly.",
    "Teaching",
    6,
    [
      "Security and legal duties become organisational impacts when a technology handles personal data or keeps a service running. A breach of customer payment data can bring investigation, cost, and loss of trust. An inaccessible app can lead to complaints and can shut out customers the organisation claims to serve.",
      "Reputation is the impact on whether people believe the organisation is competent and fair. A robot that improves safety can help reputation. A chatbot that traps customers, or tracking that feels secretive, can harm it. You are not being asked to quote a statute. You are being asked to say what the organisation would have to deal with."
    ],
    [
      mc(
        "week-17-org-trust",
        1,
        "A retailer uses purchase data for unexpected advertising and then suffers a data breach. Which organisational impacts should be named?",
        "Loss of customer trust, time and cost to respond, and possible legal trouble because personal data was mishandled",
        [
          "No organisational impact, because only the technology supplier has a reputation",
          "A guaranteed increase in sales because any publicity helps",
          "The only impact is a new feature on the shopper's receipt"
        ],
        1,
        "Correct. Mishandled data affects trust, response effort, and legal responsibility.",
        "Not quite. Reputation and legal consequences land on the organisation that uses the data, not only on a gadget."
      ),
      short(
        "week-17-org-trust-write",
        "Describe one reputation impact of an emerging technology, positive or negative. Say which stakeholder would notice it and why.",
        "Name the technology use, the reputation change, and who would notice. At least 180 characters.",
        180
      )
    ]
  ),

  build(
    "week-17-org-write",
    "Write an organisation impact",
    "Combine operational, dependence and trust impacts for one organisation.",
    "Application",
    8,
    [
      "Keep this about the organisation as a whole: its service, its reliance on a supplier, its staff capability, and its reputation. You can mention employees and customers where they cause an organisational consequence."
    ],
    [
      short(
        "week-17-org-write-write",
        "Choose one organisation and one emerging technology. Explain two organisational impacts. At least one should be a possible benefit and at least one should be a drawback, dependence, security issue, or reputation risk. Say what the organisation would need to manage.",
        "Include two impacts of different kinds and a management action. At least 230 characters. No invented financial ratios.",
        230
      )
    ]
  ),

  build(
    "week-17-stakeholders",
    "Who counts as a stakeholder",
    "Define a stakeholder in plain language and identify who is affected by a technology decision.",
    "Teaching",
    6,
    [
      "A stakeholder is a person or group affected by a decision, or who can affect that decision. For a technology project, stakeholders often include employees who use the system, customers or patients, managers, a supplier, and sometimes family members or the local community.",
      "Stakeholders do not all want the same thing. A manager may want faster service. A cashier may want a job that is still skilled and fair. A customer who cannot use a screen may want a person at the till. Naming the stakeholder stops you from writing as if 'the business' has only one experience."
    ],
    [
      mc(
        "week-17-stakeholders",
        1,
        "Which list best shows stakeholders for home health monitoring, rather than a list of equipment parts?",
        "The patient, nurses, family members who help at home, the care organisation, and the monitoring supplier",
        [
          "The sensor battery, the plastic strap, and the phone charger",
          "Only the supplier, because patients do not experience monitoring",
          "Only people who buy shares, because nobody else is affected by care technology"
        ],
        2,
        "Correct. Stakeholders are people and organisations affected by the monitoring, including the patient and staff.",
        "Not quite. Parts of a device are not stakeholders. Patients and staff are."
      ),
      short(
        "week-17-stakeholders-write",
        "For one technology project, name three stakeholders and state one interest each of them has. Make at least two of the interests different from each other.",
        "Three stakeholders with an interest each. At least 180 characters.",
        180
      )
    ]
  ),

  build(
    "week-17-checkout-tracking",
    "Checkouts and location tracking",
    "Compare stakeholder views on automated checkouts and delivery tracking.",
    "Application",
    7,
    [
      "Automated checkouts matter to shoppers in a hurry, shoppers who need help, cashiers, and store managers. Location tracking matters to customers waiting for a parcel, drivers, dispatchers, and people who worry about being watched when they are not delivering.",
      "A strong comparison does not declare one group right and delete the others. It shows the conflict and what a fair design would protect."
    ],
    [
      mc(
        "week-17-checkout-tracking",
        1,
        "A driver accepts tracking during deliveries but objects to tracking on unpaid breaks. Which stakeholder reading is the most accurate?",
        "The driver and the company share an interest in delivery proof, but the driver's privacy interest is different once the work purpose has stopped",
        [
          "Drivers are not stakeholders in a tracking system used on their vans",
          "Customers waiting for parcels have the same interest as a driver on a break",
          "Any objection to tracking means the organisation must stop all deliveries"
        ],
        3,
        "Correct. Stakeholders can agree on one use and disagree when the purpose changes.",
        "Not quite. The driver is a stakeholder. Delivery proof and break privacy are different interests."
      ),
      short(
        "week-17-checkout-tracking-write",
        "Compare two stakeholders affected by self-checkout or by delivery tracking. State what each wants, where their interests clash, and one design choice that would reduce the clash.",
        "Name two stakeholders, two interests, the clash, and one design choice such as a staffed till or a limit on tracking. At least 220 characters.",
        220
      )
    ]
  ),

  build(
    "week-17-robotics-monitoring",
    "Robotics and remote monitoring",
    "Classify impacts of robotics and remote monitoring by who feels them most directly.",
    "Classification",
    6,
    [
      "Robotics in a workplace and remote monitoring in care both spread impacts across groups. Sort by who feels the effect most directly in the sentence."
    ],
    [
      classify(
        "week-17-robotics-monitoring-sort",
        "Who feels this impact most directly?",
        [
          { id: "employees", label: "Employees" },
          { id: "customers", label: "Customers or patients" },
          { id: "organisation", label: "The organisation" }
        ],
        [
          { id: "m1", text: "Operators need new safety training before they work beside the lifting robot", correctCategoryId: "employees" },
          { id: "m2", text: "A patient feels unsettled because a home camera runs all day in the living room", correctCategoryId: "customers" },
          { id: "m3", text: "The care service cannot see alerts if the supplier platform is offline", correctCategoryId: "organisation" },
          { id: "m4", text: "Cashiers spend more time helping people who get stuck at the machine", correctCategoryId: "employees" },
          { id: "m5", text: "A customer who cannot use the booking app has no other way to get an appointment", correctCategoryId: "customers" },
          { id: "m6", text: "The retailer faces complaints and reputational harm if there is no staffed till", correctCategoryId: "organisation" }
        ],
        {
          correct: "Well sorted. Training and changed duties sit with employees. Exclusion and distress sit with customers or patients. Outages and complaints sit with the organisation.",
          incorrect: "Not quite. Look at who feels it: the worker doing the new task, the person receiving the service, or the organisation dealing with the consequence."
        }
      )
    ]
  ),

  build(
    "week-17-stakeholder-write",
    "Two stakeholder perspectives",
    "Write two stakeholder perspectives on one technology decision.",
    "Application",
    8,
    [
      "Use a scenario you can keep straight: automated checkout, delivery tracking, a workplace robot, or remote health monitoring. Give each stakeholder a fair concern or hope. Do not turn one of them into a cartoon."
    ],
    [
      short(
        "week-17-stakeholder-write-write",
        "Choose one technology decision. Write the perspective of two stakeholders. For each, state how they are affected and what they would want the organisation to do. Then say one point the organisation should not ignore.",
        "Two perspectives plus one point to protect. At least 230 characters.",
        230
      )
    ]
  ),

  build(
    "week-17-balanced-shape",
    "Shape a balanced explanation",
    "Include a positive, a negative, and the people affected before recommending anything.",
    "Teaching",
    6,
    [
      "A balanced explanation is not a claim that every impact is equally serious. It means you have looked at more than the brochure. State one positive impact, one negative impact or risk, and who feels each of them.",
      "Then you can recommend. A recommendation with only benefits is an advert. A recommendation with only problems, and no use or benefit, does not explain why anyone would adopt the technology."
    ],
    [
      mc(
        "week-17-balanced-shape",
        1,
        "Which note is balanced enough to support a recommendation?",
        "Home monitoring may alert nurses sooner, but some patients may dislike being watched and staff need time to check alerts, so the service should keep a review step and a way to opt out of cameras",
        [
          "The technology is new, so the organisation should adopt it immediately with no negatives named",
          "There is a risk, so the idea must be rejected without saying what problem it was meant to solve",
          "Balanced means writing the supplier's slogan twice"
        ],
        0,
        "Correct. Name a benefit, a negative, the people affected, and a condition that would make use fairer.",
        "Not quite. Include both a reason to use the technology and a harm or limit, with the people who feel them."
      ),
      short(
        "week-17-balanced-shape-write",
        "Write a short balanced explanation of one technology use. Include one positive impact, one negative impact or risk, and the stakeholder for each.",
        "Label the positive, the negative, and the stakeholders. At least 190 characters. No slogan-only answers.",
        190
      )
    ]
  ),

  build(
    "week-17-reduce-harm",
    "Reduce the negative impact",
    "Choose practical steps that reduce harm without pretending the harm vanishes.",
    "Teaching",
    6,
    [
      "Reducing harm is a practical change to the way the technology is introduced. Examples include keeping a staffed till, training before go-live, a human review of AI flags, a limit on when tracking is on, an alternative booking route, captions and resizable text, and a clear explanation of what data is used for.",
      "A good step matches the harm. Training does not fix an app-only service for someone with no device. A privacy notice does not, on its own, fix a camera that patients were not able to refuse. Say what the step changes."
    ],
    [
      mc(
        "week-17-reduce-harm",
        1,
        "Harbour Lane wants self-checkout but knows some customers cannot use the screen. Which step best reduces that harm?",
        "Keep a staffed till available and train cashiers to help people at the machines",
        [
          "Remove all tills and all staff so the problem cannot be reported",
          "Add a privacy notice about delivery vans, which does not help the checkout",
          "Assume every customer will learn the screen on the day without any alternative"
        ],
        1,
        "Correct. A staffed route and trained help match the exclusion harm.",
        "Not quite. Match the step to customers who cannot use the screen. An unrelated notice does not do that."
      )
    ]
  ),

  build(
    "week-17-recommendation",
    "A supported conclusion",
    "Reach a recommendation that follows from the impacts, without advanced finance.",
    "Teaching",
    6,
    [
      "A supported conclusion follows the points you have already made. You might recommend a limited trial, a rollout with conditions, or a delay until an alternative route and training exist. You should say who the conditions protect.",
      "You do not need profit percentages, return on investment, or other advanced finance. It is enough to say, in plain language, whether the use is justified for this organisation if the harms are reduced. Invented savings make the conclusion weaker, not stronger.",
      {
        title: "Conditions, not slogans",
        text: "Prefer 'use it if these protections are in place' or 'do not rely on it until this gap is closed' over 'adopt it because it is the future'."
      }
    ],
    [
      mc(
        "week-17-recommendation",
        1,
        "Which conclusion is best supported?",
        "Trial live route updates with dispatchers for a month, keep drivers able to reject an unsafe suggestion, and review missed deliveries before a wider rollout",
        [
          "Buy the system today because a futuristic name guarantees better deliveries",
          "Reject every routing tool forever because software can display a map",
          "Recommend the tool because an invented 300 percent saving proves it"
        ],
        2,
        "Correct. The trial, the driver override, and the review follow from the operational benefit and the safety concern.",
        "Not quite. A conclusion should follow the impacts. Novelty and invented percentages are not support."
      )
    ]
  ),

  build(
    "week-17-balanced-write",
    "Write a recommendation",
    "Produce a balanced recommendation with harms reduced and a clear conclusion.",
    "Application",
    8,
    [
      "Use one organisation and one technology. You are practising the shape of a fair recommendation, not producing a finished formal report and not calculating profit."
    ],
    [
      short(
        "week-17-balanced-write-write",
        "Write a balanced recommendation. Include the technology use, one positive impact, one negative impact, who is affected, one step to reduce the harm, and a conclusion with a condition. Do not invent financial figures.",
        "Cover use, positive, negative, people, harm reduction, and a conditional conclusion. At least 260 characters.",
        260
      )
    ]
  ),

  build(
    "week-17-reflection",
    "Impacts and a fair conclusion",
    "Reflect on employee, customer and organisation impacts of two technologies in a chosen sector.",
    "Reflection",
    12,
    [
      "This is formative practice. If you have already chosen a sector and two emerging technologies, you can use them here. If not, choose them now. Healthcare, education, retail, financial services, manufacturing, agriculture, logistics, games development and digital media are all suitable.",
      {
        title: "What to include",
        text: "For the technologies, discuss impacts on employees, customers or service users, and the organisation. Include positives and negatives. Say how the negatives could be reduced. End with a balanced conclusion and a condition. Do not invent statistics, and do not present this as a finished assignment."
      }
    ],
    [
      reflection(
        "week-17-reflection-q",
        "Choose a sector, an organisation type, and two emerging technologies. Explain how their use could affect employees, customers or service users, and the organisation. For each technology include at least one positive impact and one negative impact or risk. Explain how the organisation could reduce the negatives. Finish with a balanced conclusion that says whether you would recommend the uses, and under what conditions.",
        640,
        "Sentence starters: The sector and organisation type are... The first technology is... Employees could be affected because... Customers or service users could be affected because... The organisation could be affected because... A positive impact is... A negative impact or risk is... The harm could be reduced by... The second technology is... Employees... Customers or service users... The organisation... A positive is... A negative or risk is... The harm could be reduced by... My conclusion is... I would only recommend this if... Write at least 640 characters in your own words. Do not invent figures."
      )
    ]
  )
];

const activityIds = week17Activities.map((item) => item.id);

if (activityIds.length !== 25 || new Set(activityIds).size !== 25) {
  console.error(`Expected 25 unique week-17 activities, found ${activityIds.length}.`);
  process.exit(1);
}
if (!activityIds.every((id) => id.startsWith("week-17-"))) {
  console.error("All week-17 activity IDs must start with week-17-.");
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

const studentText = learnerStrings(week17Activities).join("\n");
const forbidden = [
  ["em dash", /\u2014/],
  ["en dash", /\u2013/],
  ["AC code", /AC\s*\d/i],
  ["learning outcome code", /\bLO\s*\d/i],
  ["Oakfield", /Oakfield/i],
  ["assignment-ready claim", /model answer to copy:/i],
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
for (const act of week17Activities) {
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
  console.error("Duplicate block ids in week 17.");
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
const preservedIds = existing.filter((item) => !String(item.id || "").startsWith("week-17-")).map((item) => item.id);
const withoutWeek17 = existing.filter((item) => !String(item.id || "").startsWith("week-17-"));
if (preservedIds.length !== withoutWeek17.length) {
  console.error("Refusing to rewrite existing activities.");
  process.exit(1);
}
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek17, ...week17Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-17-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-17-session",
    "0.1.0",
    {
      title: "Week 17 session",
      kind: "session",
      summary:
        "One 1.5-hour session on impacts of emerging technologies for employees, customers and organisations, including stakeholder views and balanced recommendations.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-17", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-17");
weeks.push(
  envelope(
    "lp.content.week",
    "week-17",
    "0.1.0",
    {
      teachingWeek: 17,
      title: "Impacts of Emerging Technologies",
      status: "planned",
      professionalPractice: "Explain impacts of emerging technologies and make a balanced recommendation",
      route: "week-17/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-17-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-17")) curriculum.relationships.weeks.push("week-17");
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
for (const act of week17Activities) {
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
