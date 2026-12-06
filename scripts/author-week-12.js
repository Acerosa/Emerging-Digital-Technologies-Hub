#!/usr/bin/env node
"use strict";

/**
 * Author Week 12: Costs and drawbacks of emerging technologies.
 * Internal mapping: learning outcome LO2, assessment criterion AC2.2
 * (hardware, software, training and change management). Criterion codes
 * stay in this comment and are not written into learner-facing copy.
 *
 * Regenerates week-12 activities, session, week row and package.json.
 * Only week-12-* activities and the week-12 session/week rows are replaced.
 * Weeks 1–11, their activity IDs and marking keys are left unchanged.
 *
 * Week 11 already teaches benefits, including ways technology can reduce
 * waste, energy, admin and maintenance. This week teaches the costs and
 * drawbacks of introducing the technology. It does not repeat those benefits.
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

const week12Activities = [
  build(
    "week-12-starter",
    "Is new technology always worth the cost?",
    "Introduce the costs and drawbacks of bringing emerging technologies into a business, after the benefits studied in Week 11.",
    "Starter",
    4,
    [
      "Last week you explained benefits: what a business can gain after it adopts a technology, and how it might measure that gain. Benefits can include faster work, happier customers or lower waste. A benefit on its own does not prove the technology is worth buying.",
      "This week asks a different question. What does it cost to introduce the technology, and what can go wrong while people change how they work? You will look at four groups of cost: hardware, software, training and change management. You will also look at disruption to everyday work.",
      {
        title: "Cost, drawback, then impact",
        text: "A strong explanation names the cost or drawback, says why it happens, then says how it affects the business. For example: new drones must be repaired (the cost), because parts wear out in daily use (why), so deliveries stop when too many drones are in the workshop (impact)."
      }
    ],
    [
      mc(
        "week-12-starter",
        1,
        "Which question is the main focus of Week 12?",
        "What costs and drawbacks come with introducing a technology, and how do they affect the business?",
        [
          "What improved after the organisation adopted the technology, and how can that be measured?",
          "Which business objective is the organisation trying to reach?",
          "How does a sensor send a reading from a device to a server?"
        ],
        1,
        "Correct. Week 12 explains the costs and drawbacks of introducing technology, and what those mean for the business. Measuring benefits was Week 11.",
        "Not quite. Benefits after adoption were Week 11. This week looks at the costs and drawbacks of introducing the technology."
      ),
      mc(
        "week-12-starter",
        2,
        "A shop could save employee time with a stock robot, but the robot is expensive and the team needs training. What should the shop weigh up before it decides?",
        "The likely benefits together with the costs and drawbacks, because a time saving can still be too expensive or too disruptive",
        [
          "Only the time saving, because any benefit means the robot is worth buying",
          "Only whether a rival shop has a robot, because matching a rival removes the need to check the costs",
          "Only the robot's model number, because a newer model is always the better spend"
        ],
        3,
        "Correct. A benefit from Week 11 still has to be set against what the business will pay and what may be disrupted.",
        "Not quite. A benefit, a rival's choice or a newer model does not remove the need to look at costs and drawbacks."
      )
    ]
  ),

  build(
    "week-12-understand-costs",
    "Understanding costs and drawbacks",
    "Explain what a cost and a drawback are when a business introduces emerging technology.",
    "Teaching",
    4,
    [
      "A cost is something the business gives up to introduce the technology. Some costs appear on an invoice, such as equipment or a software subscription. Others are harder to see, such as employee time, a slower week while people learn, or meetings to explain the change.",
      "A drawback is a negative effect of the introduction. The technology might still be useful and still cause problems: a service pauses during installation, employees worry about their jobs, or the new system does not fit the one the business already uses. Drawbacks matter because they can stop the benefit from happening.",
      {
        title: "Both can be true",
        text: "A warehouse robot can pack more boxes, which is a benefit. The same robot can be costly to buy and can slow the warehouse down on the day it is installed. The business needs both sides before it decides."
      }
    ],
    [
      mc(
        "week-12-understand-costs",
        1,
        "Which statement best explains a cost of introducing technology?",
        "Something the business gives up, such as money or employee time, in order to bring the technology in",
        [
          "Any benefit the business hopes to measure after a year",
          "The name of the company that designed the technology",
          "A promise that the technology will work on the first day"
        ],
        0,
        "Correct. Costs are what the business spends or gives up, including time as well as money.",
        "Not quite. A benefit, a company name or a promise is not a cost. A cost is money, time or another resource the business gives up."
      ),
      mc(
        "week-12-understand-costs",
        2,
        "A clinic's online booking system could shorten waiting times, but the phone team cannot answer calls during the half-day switchover. What is the drawback?",
        "Patients cannot get through while the change is happening, so the service is disrupted",
        [
          "Shorter waiting times after the system is working well",
          "The fact that patients can book from home once the system is live",
          "A later reduction in missed appointments"
        ],
        2,
        "Correct. The drawback is the disruption during the change. Shorter waits would be a benefit, if they happen afterwards.",
        "Not quite. Shorter waits, home booking and fewer missed appointments are possible benefits. The drawback is the disruption while the system is switched on."
      )
    ]
  ),

  build(
    "week-12-initial-ongoing",
    "Initial and ongoing costs",
    "Sort one-off setup costs from costs that continue after the technology is in use.",
    "Classification",
    5,
    [
      "Initial costs are paid to get started. They include buying equipment, installing it, and the first training course before the technology goes live. Once those jobs are done, that particular bill is not paid again every month.",
      "Ongoing costs continue while the business uses the technology. Examples are monthly software subscriptions, repairs, replacement of worn parts, and short training sessions when the system changes. A business that only looks at the first invoice can miss what it will keep paying.",
      {
        title: "Ask when the bill comes back",
        text: "If the business pays it to get started, it is initial. If a similar bill returns next month or next year, it is ongoing. Replacing a broken headset two years later is ongoing, because it is not part of the first purchase."
      }
    ],
    [
      classify(
        "week-12-initial-ongoing-q1",
        "Sort each example into an initial cost or an ongoing cost.",
        [
          { id: "initial", label: "Initial cost" },
          { id: "ongoing", label: "Ongoing cost" }
        ],
        [
          { id: "i1", text: "Buying a set of warehouse robots", correctCategoryId: "initial" },
          { id: "i2", text: "Paying a technician each year to service those robots", correctCategoryId: "ongoing" },
          { id: "i3", text: "Fitting Internet of Things (IoT) sensors to the shelves", correctCategoryId: "initial" },
          { id: "i4", text: "A monthly subscription for the sensor dashboard", correctCategoryId: "ongoing" },
          { id: "i5", text: "A one-off course for employees before the robots go live", correctCategoryId: "initial" },
          { id: "i6", text: "Short refresher sessions whenever the robot software changes", correctCategoryId: "ongoing" }
        ],
        {
          correct: "Well sorted. Buying, fitting and the first course are paid to get started. Servicing, the monthly dashboard and later refreshers keep coming back.",
          incorrect: "Not quite. Ask whether this payment gets the technology started, or whether a similar payment returns later. Replacement, subscriptions and refreshers return. The first purchase, the fitting and the first course do not."
        }
      ),
      mc(
        "week-12-initial-ongoing",
        2,
        "A business budgets only for the purchase of virtual reality (VR) headsets. Why is that budget incomplete?",
        "The headsets will also need setup, and later they may need repairs, replacement or software that is billed again",
        [
          "The purchase price already includes every future repair and every future subscription",
          "Ongoing costs are only paid by customers, never by the business",
          "Initial costs are paid every month, so the first invoice is the ongoing cost"
        ],
        3,
        "Correct. The first invoice is only the start. Setup and later repairs, replacements or subscriptions are further costs.",
        "Not quite. The purchase price does not automatically cover later repairs or subscriptions, and those bills belong to the business that uses the equipment."
      )
    ]
  ),

  build(
    "week-12-hardware-purchase",
    "Hardware purchasing costs",
    "Identify the equipment a business buys when it introduces robotics, IoT devices, drones or virtual reality.",
    "Teaching",
    4,
    [
      "Hardware means the physical equipment. For emerging technologies that can include warehouse robots, Internet of Things (IoT) sensors, delivery drones and virtual reality (VR) headsets. The purchase cost is the price of that equipment before anyone has installed it or learned to use it.",
      "The price depends on how many items the business needs and how specialised they are. One VR headset for a design review is a different purchase from a set of headsets for a whole testing team. A surgical robot costs far more than a shop sensor. The business also has to ask whether its current rooms, power supply and network can take the new equipment.",
      {
        title: "The invoice is not the whole story",
        text: "Paying for a drone, a robot, a sensor or a headset gets the object through the door. Installation, repairs and training are separate costs, even though they exist because the equipment was bought."
      }
    ],
    [
      mc(
        "week-12-hardware-purchase",
        1,
        "Which set is made up of hardware purchase costs?",
        "A warehouse robot, IoT shelf sensors, delivery drones and VR headsets",
        [
          "A monthly cloud fee, a software licence and a helpline subscription",
          "A training course, a team briefing and time spent rewriting job guides",
          "Customer reviews, a brand logo and a social media account"
        ],
        2,
        "Correct. Those are physical items the business buys. Software fees and training are real costs, but they are not hardware purchases.",
        "Not quite. Software fees, training time and publicity are other kinds of cost. Hardware purchases are the physical items, such as robots, sensors, drones and headsets."
      ),
      mc(
        "week-12-hardware-purchase",
        2,
        "Why might two businesses pay very different amounts for virtual reality equipment?",
        "One may need a single headset for occasional design reviews, while the other needs a set for every tester, plus computers powerful enough to run it",
        [
          "Hardware prices are the same for every business, so the totals cannot differ",
          "The business that uses VR for games never pays for headsets",
          "A headset purchase includes all future software and all employee training"
        ],
        0,
        "Correct. The hardware bill follows how many people must use the equipment and what else has to be bought so it can run.",
        "Not quite. Quantities and the computers needed to run the headsets change the bill. Buying headsets does not automatically include software and training."
      )
    ]
  ),

  build(
    "week-12-hardware-install",
    "Hardware installation and upgrades",
    "Explain why fitting equipment, and upgrading what the business already has, adds cost after the purchase.",
    "Teaching",
    4,
    [
      "Installation is the work that puts equipment into use. A robot may need to be fixed to the floor and connected to power. Internet of Things (IoT) sensors may need to be mounted and linked to the network. Drones need a safe charging area. A virtual reality (VR) headset needs a clear space and a computer that can run the software.",
      "An upgrade is a change to equipment the business already owns so the new technology can work. Older computers may be too slow for VR. A warehouse wireless network may be too weak for dozens of sensors. Those upgrades are caused by the new technology, even though they are not the robot, sensor, drone or headset itself.",
      {
        title: "Why this affects the business",
        text: "Installation and upgrades take money and time. While floors are being fitted or networks are being changed, normal work may have to pause. If the business skips this work, the new equipment may sit unused."
      }
    ],
    [
      mc(
        "week-12-hardware-install",
        1,
        "A farm buys crop-monitoring drones. Which extra hardware cost is an installation cost?",
        "Building a covered charging and storage area and connecting it to power before the drones can be used each day",
        [
          "The advertised price of the drones on the supplier's website",
          "A monthly fee for the map software the pilots open on a laptop",
          "A one-day course that teaches pilots how to plan a safe flight"
        ],
        1,
        "Correct. Preparing a place and a power supply so the drones can actually be used is installation. The purchase, the software fee and the course are different costs.",
        "Not quite. The website price is the purchase. The map fee is software. The course is training. Installation is the work that puts the equipment in place so it can be used."
      ),
      mc(
        "week-12-hardware-install",
        2,
        "Pixel Forge Games wants developers to test in virtual reality. The studio computers cannot run the headsets smoothly. What is the upgrade cost?",
        "Replacing or improving those computers so the headsets can be used for development and testing",
        [
          "The original price paid for the headsets",
          "A poster telling players that a VR game is planned",
          "The savings the studio hopes to make next year"
        ],
        3,
        "Correct. The computers are existing equipment that must be improved because the new headsets need them. That upgrade is a further cost.",
        "Not quite. The headset price is the purchase, a poster is publicity, and hoped-for savings are not a cost. The upgrade is the improvement to computers the studio already has."
      )
    ]
  ),

  build(
    "week-12-hardware-maintain",
    "Hardware maintenance and repairs",
    "Explain servicing, repairs and replacement as costs that continue after equipment is bought.",
    "Teaching",
    4,
    [
      "Equipment wears out and breaks. Robots need servicing. Drone propellers and batteries need replacing. Virtual reality (VR) cables and headsets get damaged. Internet of Things (IoT) sensors need new batteries or a visit when they stop sending readings. Maintenance is planned care. A repair is the work done after something fails. Replacement means buying the item again when it cannot be fixed.",
      "These costs continue after the purchase. A business can pay a supplier a maintenance contract, keep spare parts, or lose work while a machine is out of use. A broken delivery drone does not only cost the price of a propeller. Parcels that drone should have carried have to be delivered another way.",
      {
        title: "Purchase is not the last hardware cost",
        text: "If a business plans only for the day the equipment arrives, it will be surprised by the workshop bill later. Maintenance, repairs and replacement are part of using hardware, not an optional extra."
      }
    ],
    [
      mc(
        "week-12-hardware-maintain",
        1,
        "Which example is a hardware maintenance cost rather than the original purchase?",
        "A yearly service contract for warehouse robots, including checks and replacement of worn parts",
        [
          "The first invoice for buying the robots",
          "A training morning for new starters who have never seen the robots",
          "The rent of the warehouse building, which was already being paid"
        ],
        0,
        "Correct. A service contract looks after equipment that has already been bought, so it is maintenance.",
        "Not quite. The first invoice is the purchase. Training is a people cost. Rent was already a building cost. Maintenance is the planned care of the equipment."
      ),
      mc(
        "week-12-hardware-maintain",
        2,
        "Three of a courier's six drones are waiting for new batteries, so local drone drops stop for two days. What is the impact on the business?",
        "The courier pays for the batteries and must deliver those parcels another way until the drones are back in use",
        [
          "The courier no longer has any hardware costs because the drones were bought last year",
          "Battery replacement is a one-off software licence",
          "Customers receive the parcels faster because fewer drones are flying"
        ],
        2,
        "Correct. The repair or replacement costs money, and the failed equipment also disrupts the deliveries it was meant to do.",
        "Not quite. Buying the drones last year does not cancel later battery costs, and fewer working drones slow those deliveries down."
      ),
      mc(
        "week-12-hardware-maintain",
        3,
        "Why should a business treat replacement of damaged VR headsets as a planned possibility?",
        "Headsets can be broken in everyday testing, so the studio may have to buy more during the life of the project",
        [
          "A headset can only be bought once, and suppliers refuse all later orders",
          "Replacement is free if the first headset was expensive",
          "Headsets do not wear out when many people use them each day"
        ],
        1,
        "Correct. Everyday use can damage equipment, so replacement is a later hardware cost the business may have to pay.",
        "Not quite. Suppliers do sell replacements, and heavy use can damage headsets. A high first price does not make later replacements free."
      )
    ]
  ),

  build(
    "week-12-software-licences",
    "Software licences and subscriptions",
    "Explain payments for software, including licences, subscriptions, cloud services and artificial intelligence tools.",
    "Teaching",
    4,
    [
      "Software is the programs and online services that make a system work. A business might buy a licence, which is permission to use a program, often for a set number of people or computers. Or it might pay a subscription, which is a fee each month or year to keep using the service.",
      "Cloud services and artificial intelligence (AI) tools are often sold this way. A business might pay every month for an AI customer-service tool, a cloud design platform, or a drone-mapping service. If the subscription stops, the tool may stop too. The fee can also rise when more employees need access, or when the business stores more data.",
      {
        title: "Who the licence covers",
        text: "A licence for five developers does not automatically cover twenty. Adding people, sites or extra features can raise the bill. That is why a cheap trial price can be a poor guide to the real cost."
      }
    ],
    [
      mc(
        "week-12-software-licences",
        1,
        "Which is a software subscription cost?",
        "A monthly fee so the business can keep using an AI customer-service tool in the cloud",
        [
          "The price of the tablets employees hold while they use the tool",
          "A one-off payment to a builder for new shop shelving",
          "The wages already paid for the normal weekly shift"
        ],
        2,
        "Correct. A repeating fee for permission to keep using an online tool is a software subscription.",
        "Not quite. Tablets are hardware, shelving is a building cost, and ordinary wages are not the software fee. The subscription is the repeating payment for the tool."
      ),
      mc(
        "week-12-software-licences",
        2,
        "A studio's virtual reality engine licence covers eight developers. Twelve people now need it. What happens to the cost?",
        "The business may have to pay for more seats, because the current licence does not cover the extra people",
        [
          "The licence automatically becomes free once more than eight people need it",
          "Hardware repairs on the headsets replace the need for a software licence",
          "The original eight seats can be shared by everyone with no extra fee and no waiting"
        ],
        0,
        "Correct. A licence is often limited to a number of users. More users can mean a higher software cost.",
        "Not quite. Needing more users does not make the licence free, and headset repairs do not replace permission to use the software."
      )
    ]
  ),

  build(
    "week-12-software-integration",
    "Software integration and updates",
    "Explain the cost of connecting new software to existing systems and of keeping it updated.",
    "Teaching",
    4,
    [
      "Integration means connecting the new software to systems the business already uses, such as the till, the stock list, the customer records or the delivery routes. If an artificial intelligence (AI) assistant cannot see the order system, employees may have to copy information across by hand. That joining-up work takes specialist time and can delay the launch.",
      "Updates are later versions of the software. They can fix problems and add features, but they can also change the screens employees know, or break a connection that used to work. The business may pay for technical support, and it may need a short period of retesting before everyone uses the update. Cloud services often update on the supplier's timetable, so the business has to be ready.",
      {
        title: "Why the link matters",
        text: "Software that sits beside the real business systems creates double work and mistakes. Paying for the program is only useful if it can work with the way the business already runs."
      }
    ],
    [
      mc(
        "week-12-software-integration",
        1,
        "A new stock app cannot read the shop's existing product list. Which cost is this most likely to create?",
        "Specialist time to connect the app to the current product list, or extra employee time copying products across",
        [
          "A lower hardware bill, because software problems reduce the price of the tills",
          "No cost, because a product list never needs to meet another system",
          "An immediate saving equal to the app's subscription"
        ],
        1,
        "Correct. Making two systems work together, or bridging them by hand, costs time and can delay the benefit.",
        "Not quite. A missing connection does not cheapen the tills or create a saving. Someone has to connect the systems or copy the information."
      ),
      mc(
        "week-12-software-integration",
        2,
        "Why can a software update be a cost even when the supplier does not charge an extra fee for it?",
        "Employees may need time to relearn changed screens, and the business may need to retest links to other systems before the update is used widely",
        [
          "A free update deletes the need for any computers",
          "Updates only matter to customers' home devices, never to business systems",
          "An update always removes every existing cost from the budget"
        ],
        3,
        "Correct. Even a free update can cost staff time and testing if screens or connections change.",
        "Not quite. An update does not remove computers or wipe the budget. The cost is the time needed to check the change and help people use it."
      )
    ]
  ),

  build(
    "week-12-software-hidden",
    "Hidden costs of software",
    "Explain why software that is free at the start can still cost a business money and time.",
    "Teaching",
    4,
    [
      "Some software is free to try, free for a small amount of use, or free to download. That does not mean the business can run it at no cost. Someone has to set it up, connect it to other systems, check its results and help employees when it fails. Those hours are a cost even when no invoice arrives.",
      "A free artificial intelligence (AI) tool may limit how many questions a business can ask, then charge once the team uses it all day. A cloud store may be free until the files grow, then charge for extra space. A free program may have no technical support, so employees spend longer fixing problems themselves. If the supplier changes the free offer, the business may have to pay or move its work.",
      {
        title: "Look past the first price",
        text: "Ask who will set it up, who will support it, what happens when use grows, and whether it still works with the other systems. A zero purchase price can hide all of those."
      }
    ],
    [
      mc(
        "week-12-software-hidden",
        1,
        "A cafe starts using a free AI menu assistant. Staff still spend an hour a day correcting wrong answers and copying orders into the till. What is the hidden cost?",
        "Employee time spent checking and re-entering work, even though the assistant itself has no fee",
        [
          "There is no cost, because a free tool cannot affect the business",
          "The cafe must buy new tables before any free software can be opened",
          "The only possible cost is the electricity used by the street lights outside"
        ],
        0,
        "Correct. Staff time is a real cost. Free software can still create work when its results have to be checked and copied into other systems.",
        "Not quite. A zero fee does not mean zero cost. The cost here is the time employees spend correcting and re-entering information."
      ),
      mc(
        "week-12-software-hidden",
        2,
        "A cloud design service is free for the first 2 GB of files. The team now stores 50 GB. Which outcome fits the idea of a hidden software cost?",
        "The business may have to start paying for storage, support or a larger plan once it depends on the service",
        [
          "The supplier must keep the larger store free forever because the trial started at no charge",
          "Extra storage is paid for by buying more delivery drones",
          "Passing the free limit leaves the price at zero, so the business can ignore it"
        ],
        2,
        "Correct. A free limit can turn into a paid plan when the business grows into the tool. That later bill is easy to miss at the start.",
        "Not quite. A free trial does not promise unlimited storage at the same price, and extra cloud space is not a drone purchase. Growing use can create a new software cost."
      ),
      mc(
        "week-12-software-hidden",
        3,
        "Why is 'there is no support helpline' a cost for a small business using free software?",
        "Employees have to solve problems themselves, so faults take longer and pull people away from customers",
        [
          "A missing helpline means the software cannot be installed on any computer",
          "Free software is always updated by every employee at no time cost",
          "Without a helpline the business is paid by the supplier"
        ],
        1,
        "Correct. Support still happens. If the supplier does not provide it, employee time fills the gap, and customers wait while problems are fixed.",
        "Not quite. Missing support does not make the software impossible to install, and it does not pay the business. It shifts the fixing work onto employees."
      )
    ]
  ),

  build(
    "week-12-classify-costs",
    "Classifying business costs",
    "Sort examples into hardware, software, training and change management costs.",
    "Classification",
    5,
    [
      "The four cost groups in this unit are hardware, software, training and change management. Hardware is equipment. Software is programs, licences, subscriptions and the work to connect or update them. Training teaches employees how to use the technology. Change management is the work of planning the change and helping people adapt, including communication and support.",
      "Some bills are easy to misfile. A maintenance contract for drones is still hardware, because it looks after equipment. Connecting a new app to the till is software, even if an employee does the work. A meeting to explain new job roles is change management, even if no trainer sends an invoice.",
      {
        title: "Sort by what the money is for",
        text: "Ask what the business is paying for: a physical item or its upkeep, a program or online service, teaching employees, or helping people cope with the change to their work."
      }
    ],
    [
      classify(
        "week-12-classify-costs-q1",
        "Sort each cost into hardware, software, training or change management.",
        [
          { id: "hardware", label: "Hardware" },
          { id: "software", label: "Software" },
          { id: "training", label: "Training" },
          { id: "change", label: "Change management" }
        ],
        [
          { id: "c1", text: "Buying delivery drones for a local parcel route", correctCategoryId: "hardware" },
          { id: "c2", text: "A monthly fee for an artificial intelligence customer-service tool", correctCategoryId: "software" },
          { id: "c3", text: "A trainer's invoice for a two-day course on the new theatre equipment", correctCategoryId: "training" },
          { id: "c4", text: "Paid time for meetings that explain new job roles and listen to employee concerns", correctCategoryId: "change" },
          { id: "c5", text: "Replacement batteries and a service visit for virtual reality headsets", correctCategoryId: "hardware" },
          { id: "c6", text: "Specialist work to connect a new booking app to the existing patient-record system", correctCategoryId: "software" }
        ],
        {
          correct: "Well sorted. Equipment and its upkeep are hardware. Fees and connections are software. A course is training. Meetings that help people adapt are change management.",
          incorrect: "Not quite. Ask what is being paid for. Drones, batteries and headset servicing are hardware. Tool fees and connecting systems are software. A course is training. Meetings about new roles and concerns are change management."
        }
      ),
      mc(
        "week-12-classify-costs",
        2,
        "A manager calls every cost 'the IT bill'. Why is that unhelpful when the business is deciding whether to invest?",
        "Different costs behave differently. Equipment, subscriptions, courses and support for employees can be cut or delayed in different ways",
        [
          "Only hardware can be written down, so the other three groups do not affect the decision",
          "Change management is a type of drone, so it belongs with the purchase price",
          "Training costs are paid by customers at the till, so the business can ignore them"
        ],
        3,
        "Correct. Splitting the costs shows what is paid once, what repeats, and what is about people. That gives a fairer decision than one mixed total.",
        "Not quite. Software, training and change management all affect the business. They are not drones, and customers do not pay the training invoice."
      )
    ]
  ),

  build(
    "week-12-why-training",
    "Why employees need training",
    "Explain why people need to learn new technology, and how that differs from training an artificial intelligence model.",
    "Teaching",
    4,
    [
      "Employees need training when a technology changes the tasks they do. A nurse using robotic-assisted surgery equipment, a driver working beside delivery drones, or a developer building a virtual reality game cannot rely only on their old routine. Without training they work slowly, make mistakes, avoid the new system, or use only a small part of it. The business then pays for technology it does not fully get the benefit from.",
      "Training employees is not the same as training an artificial intelligence (AI) model. Employee training teaches people. Training an AI model means giving the system examples so it can spot patterns. That can cost computing time, carefully prepared data and specialist staff. A business can face both costs: one so the system learns, and one so employees can work with it safely.",
      {
        title: "People still make the judgement",
        text: "Even a well-trained AI tool needs employees who know when to trust it, when to correct it, and how it fits the job. That is a training need, not a software licence."
      }
    ],
    [
      mc(
        "week-12-why-training",
        1,
        "Why do employees need training when a new technology is introduced?",
        "Their tasks change, so without practice they are more likely to make mistakes, work slowly or leave the new system unused",
        [
          "Training is only needed when the software was free to download",
          "Employees already know every workplace system if they use a phone at home",
          "People who already work in the business can skip training, because training is only for new starters"
        ],
        1,
        "Correct. New tools change the work. Training helps employees use them properly so the business can gain the benefit it paid for.",
        "Not quite. A free download, a phone at home, or already having a job does not teach the new workplace tasks. People need training because the job itself changes."
      ),
      mc(
        "week-12-why-training",
        2,
        "Which sentence correctly separates the two kinds of training?",
        "Training employees teaches people to use the system. Training an AI model feeds examples into the system so it can improve its answers",
        [
          "They are the same job, because employees and AI models attend the same classroom course",
          "Training an AI model means sending every employee on a week away from work",
          "Training employees means deleting customer records so the model has no examples"
        ],
        0,
        "Correct. One cost is about people learning the job. The other is about preparing examples and computing so the AI system itself improves.",
        "Not quite. Employees do not learn by the same process as a model, and training a model is not a staff away-day. Keep the two costs separate."
      )
    ]
  ),

  build(
    "week-12-training-money",
    "Financial costs of training",
    "Identify the bills and paid time attached to external training, internal training and cover.",
    "Teaching",
    4,
    [
      "External training is provided by someone outside the business, such as the equipment supplier or a specialist college. The business may pay a course fee, travel, or a charge for the trainer to come on site. Internal training is run by the business's own employees. It may have no course fee, but those employees are paid while they prepare and teach instead of doing their usual work.",
      "There is also the cost of the people being trained. While they are in the session they are not serving customers, packing orders or writing code. Someone else may have to cover their work, and that cover can mean overtime or temporary staff. A short course for a whole team can therefore cost much more than the trainer's invoice.",
      {
        title: "Add the cover, not just the fee",
        text: "Course fee + travel + trainer time + employee time off the job + cover. Missing the last two makes training look cheaper than it is."
      }
    ],
    [
      mc(
        "week-12-training-money",
        1,
        "Which list best captures the financial costs of sending theatre staff on an external robotics course?",
        "The course fee, travel, the staff's paid time away from theatre, and any cover for their shifts",
        [
          "Only the course fee, because paid time and cover are not business costs",
          "The purchase price of the robot, and nothing to do with people",
          "A software subscription for a game the staff play in the evening"
        ],
        2,
        "Correct. The invoice is only part of the cost. Paid time away from the job, and cover for that time, are training costs too.",
        "Not quite. Staff are still paid during the course, and their work still needs doing. Those costs sit with the course fee, not with an unrelated subscription."
      ),
      mc(
        "week-12-training-money",
        2,
        "An experienced developer spends two days teaching colleagues a new virtual reality tool, and there is no external invoice. Why is this still a financial cost?",
        "The business pays that developer for time that is not spent building the game, and the colleagues are also away from their own work",
        [
          "Internal training is free in every sense because no outside company is paid",
          "The developer is only a cost if they buy a new headset during the session",
          "Colleagues can train themselves in the same two days without stopping their tasks"
        ],
        0,
        "Correct. Internal training moves paid people off their normal work. That time is a cost even when no outside trainer sends a bill.",
        "Not quite. 'No invoice' does not mean 'no cost'. The cost is the paid time of the person teaching and the people learning."
      ),
      mc(
        "week-12-training-money",
        3,
        "A shop trains six people on a new till one morning and pays two extra staff to keep the checkouts open. Which description of the extra staff is right?",
        "They are cover, a training cost, because the business is paying them so the learners can leave the tills",
        [
          "They are a hardware upgrade, because extra people stand next to the tills",
          "They are a software licence, because the shop stays open that morning",
          "Their wages are ordinary sales income, so they do not belong to the cost of the course"
        ],
        3,
        "Correct. Cover is paid so that training can happen without closing the service. It belongs with the cost of training.",
        "Not quite. Extra staff are not hardware or a software licence. Keeping the shop open does not cancel their wages."
      )
    ]
  ),

  build(
    "week-12-training-productivity",
    "Training and reduced productivity",
    "Explain why output falls while employees learn, and why skills still need updating later.",
    "Teaching",
    5,
    [
      "Productivity here means how much useful work is finished in a given time. During training, and in the days afterwards, employees often finish less. They look things up, correct mistakes and ask for help. A delivery team may scan parcels more slowly. A support team may take longer on each customer. This dip is a drawback of introducing technology, even when the technology will speed the work up later.",
      "The dip is not only on the first morning. Ongoing skills development means short refreshers when software changes or when new employees join. If the business never returns to training, people invent their own methods and the system is used unevenly. The cost is real, and it is also how the business protects the benefit it expects.",
      {
        title: "Say what the customer or the team feels",
        text: "A slower week matters if queues grow, orders leave late or mistakes reach customers. Describe that impact, not only the fact that people are learning."
      }
    ],
    [
      mc(
        "week-12-training-productivity",
        1,
        "A cafe introduces tablet ordering. For two weeks, each order takes longer and the lunch queue grows. Which explanation is the strongest?",
        "Employees are still learning the screens, so productivity drops for a while and customers wait longer",
        [
          "The queue grows because tablets remove the need for any employee practice",
          "Longer orders show that training has already removed every cost",
          "Queues only grow when hardware is free"
        ],
        1,
        "Correct. Learning time reduces how much work is finished, and the impact is a longer queue for customers.",
        "Not quite. The slowdown happens because people are still learning, not because practice is unnecessary. A longer queue is a drawback, not proof that the costs have gone."
      ),
      mc(
        "week-12-training-productivity",
        2,
        "Why might a business plan a short refresher six months after the first course?",
        "Software and teams change, so skills slip or new employees miss the original course, and uneven use creates mistakes",
        [
          "A refresher deletes the original training cost from the accounts",
          "After six months every employee uses every feature perfectly without help",
          "Refreshers are only for training AI models, not people"
        ],
        2,
        "Correct. Ongoing skills development keeps the system in proper use as the software and the team change.",
        "Not quite. Later training does not erase the first cost, and people do not stay perfectly skilled on their own. A refresher is for employees, which is separate from training an AI model."
      ),
      short(
        "week-12-training-productivity-q3",
        "A parcel depot gives staff new handheld scanners. In the first week, scans take longer, a few parcels are logged twice, and vans leave twenty minutes late. Explain this drawback for the business. Use this order: the drawback, why it happens, then the impact.",
        "Name the slowdown or the mistakes, link them to people still learning, and say how late vans or repeat scans affect deliveries or customers. Do not copy a full answer from the page. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-12-change-meaning",
    "Understanding change management",
    "Explain change management as planning a change, introducing it, and helping employees adapt.",
    "Teaching",
    5,
    [
      "Change management is the process of planning, introducing and managing changes inside an organisation while helping employees adapt. It is more than an email that says a new system arrives on Monday. Someone works out who is affected, what will change in the working day, how the reason will be explained, how people will be supported, and how the business will know whether the change is working.",
      "Managing change has its own costs. Employees spend time in briefings. A coordinator may be taken off other work. Guides, floor walkers and extra support in the first weeks all cost money or time. Managing change poorly has costs too, and they are usually worse. People do not know why they must change, they keep the old method, mistakes rise, and the business has paid for technology that is barely used.",
      {
        title: "Reason, plan, support, check",
        text: "Tell people why the change is happening. Plan who is affected and when. Support them while they adapt. Then check whether the new way is actually working. Skipping the human parts is still a decision, and it has consequences."
      }
    ],
    [
      mc(
        "week-12-change-meaning",
        1,
        "Which description best matches change management?",
        "Planning and introducing a change while helping employees adapt to the new way of working",
        [
          "Buying the cheapest hardware and leaving employees to find out about it on the day",
          "A one-line poster that names the software and nothing else",
          "Deleting the old system overnight with no plan for the next morning's customers"
        ],
        0,
        "Correct. Change management covers the plan, the introduction and the support people need while their work changes.",
        "Not quite. A purchase, a poster or a sudden switch without a plan leaves employees to cope alone. That is not managing the change."
      ),
      mc(
        "week-12-change-meaning",
        2,
        "Which pair correctly shows a cost of managing change and a consequence of managing it poorly?",
        "Paid time in briefings is a cost of managing change. If nobody explains the change, employees may ignore the new system and the investment is wasted",
        [
          "A robot's purchase price is a change-management fee. Poor communication makes that robot free",
          "Change management has no cost if the software is already installed. Poor management only affects the supplier",
          "Briefings remove every drawback. Skipping them makes employees learn faster"
        ],
        3,
        "Correct. The time spent explaining and supporting people is a real cost. Skipping it can mean the technology is paid for and then not used properly.",
        "Not quite. The robot's price is hardware, not the cost of managing people. Poor communication does not make equipment free, and it does not speed up learning."
      ),
      mc(
        "week-12-change-meaning",
        3,
        "Why should employees be told the reason for a new system, not only the go-live date?",
        "People adapt more willingly when they understand the problem the business is trying to solve and what will change in their own work",
        [
          "The reason is secret, so employees should only receive a date",
          "A go-live date already explains every change to roles and customers",
          "Reasons are only needed when the technology is used at home"
        ],
        1,
        "Correct. The reason connects the change to the business problem. People can then make sense of what they are being asked to do differently.",
        "Not quite. A date says when, not why. Employees who do not understand the purpose are more likely to resist or to use the old method."
      )
    ]
  ),

  build(
    "week-12-resistance",
    "Resistance to change",
    "Explain why employees may resist new technology, including worries about jobs and changed responsibilities.",
    "Teaching",
    5,
    [
      "Resistance means employees push back against the change. They may complain, quietly keep the old method, or avoid the new system. This is common, and it is not just being awkward. Working practices are habits that help people feel competent. A new system can make skilled people feel like beginners again.",
      "Common reasons include: they were not told why the change is happening; their daily tasks will change; their responsibilities will grow or shrink; they worry the technology will be used to watch them; or they fear their job will disappear. Job-security worries are serious even when the business intends to change tasks rather than remove jobs. If resistance is ignored, the drawback spreads: errors continue, two ways of working run in conflict, and customers feel the inconsistency.",
      {
        title: "Resistance is information",
        text: "What people resist often shows a real gap: missing explanation, missing training, or a role that has not been thought through. Treating the worry as part of the plan is cheaper than discovering it after launch."
      }
    ],
    [
      mc(
        "week-12-resistance",
        1,
        "A delivery team is unhappy about new handheld scanners. Which explanation of their resistance is the strongest?",
        "The scanners change how each delivery is recorded, and some drivers worry the tracking will be used to judge them",
        [
          "Drivers resist because the scanner brand is printed in blue",
          "Resistance only happens when customers buy the scanners for home use",
          "A scanner that is easy to hold means nobody will worry about changes to the job"
        ],
        2,
        "Correct. The drawback comes from a change to working practices and from a believable worry about how the information will be used.",
        "Not quite. Colour and who buys a device for home use do not explain workplace resistance. An easy grip does not remove worries about being judged or about a changed routine."
      ),
      mc(
        "week-12-resistance",
        2,
        "Why might a skilled employee resist a system that management says will make their job easier?",
        "Their role and responsibilities may change, and they may fear looking incompetent or losing the parts of the job they value",
        [
          "If managers say the job will be easier, the employee has no reason to think about their role",
          "A tool that saves time also guarantees that nobody will lose tasks they value",
          "Employees only resist when the new system takes longer, so an easier job removes the concern"
        ],
        0,
        "Correct. Even a helpful tool can change someone's role. That can feel like a loss of skill or status, which is a people drawback.",
        "Not quite. Calling the job easier, or promising that valued tasks will stay, does not remove the worry. The resistance is a reaction to the changed role."
      ),
      short(
        "week-12-resistance-q3",
        "Two nurses want to keep a paper board instead of a new electronic one. One is worried about making a mistake in front of patients. The other is worried the board will be used to time how fast they work. Explain why they may resist, and one impact on the hospital if the concern is ignored.",
        "Use this order: the drawback, why it happens, then the impact on the hospital. Use the nurses' concerns. Do not write a speech for a manager to read out, and do not invent a promise that no job will ever change. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-12-support-staff",
    "Supporting employees through change",
    "Explain why businesses need to support employees, and what useful support looks like.",
    "Teaching",
    4,
    [
      "Support means the business helps employees adapt, rather than handing over a login and walking away. Useful support includes a clear explanation of what will change in the job, time to practise, a named person to ask, simple guides, and an honest account of how roles will be affected. Listening matters. If people fear for their jobs, silence makes the fear larger.",
      "Businesses need this support because unsupported employees make more mistakes, avoid the system, or give customers uneven service. The technology's benefit then fails to appear, even though the hardware and software have been paid for. Support has a cost, in time and sometimes in extra staffing for the first weeks. That cost is there to protect the investment. Poor support is usually more expensive, because the business pays twice: once for the technology and again to undo the confusion.",
      {
        title: "Honest support",
        text: "Promising that nothing about the job will change is rarely true, and people stop trusting it. Better support says which tasks will change, what help is available, and where a human still makes the decision."
      }
    ],
    [
      mc(
        "week-12-support-staff",
        1,
        "Which action is the best example of supporting employees through a new system?",
        "Explain what will change in the role, give time to practise, and name someone who can help in the first weeks",
        [
          "Send the login on Sunday night and expect full speed on Monday morning",
          "Tell employees their jobs cannot possibly change, even when tasks are moving to the system",
          "Remove the old process and the new training on the same morning, with nobody to ask"
        ],
        1,
        "Correct. Support connects the reason, practice time and a person to ask, so employees can adapt without being left to fail in front of customers.",
        "Not quite. A sudden login, a promise that is hard to believe, or removing help on day one leaves people unsupported. Support is planned help while they adapt."
      ),
      mc(
        "week-12-support-staff",
        2,
        "Why does a business need to support employees when it introduces technology, even though support costs time?",
        "Without support, mistakes and avoidance rise, so the business may pay for a system that does not deliver the expected benefit",
        [
          "Support is only a legal poster and has no effect on how people work",
          "Once the software is paid for, employee confidence no longer affects results",
          "Support removes the need to explain the reason for the change"
        ],
        3,
        "Correct. Support costs time, and it is how the business gives employees a fair chance to use the system well. Skipping it puts the benefit at risk.",
        "Not quite. Confidence and help change the result. Paying for software does not, by itself, mean people can use it. Support includes explanation, it does not replace it."
      )
    ]
  ),

  build(
    "week-12-gradual",
    "Gradual technology implementation",
    "Explain testing with a small group, learning from it, and only then rolling a change out more widely.",
    "Teaching",
    4,
    [
      "Gradual implementation means the business does not switch everyone on the same morning. It tests the technology with one team, one shop or one type of job, watches what happens, fixes problems, and only then extends it. A hospital might trial a scheduling screen on one ward. A courier might trial drones on one estate. Pixel Forge Games might have one squad test a virtual reality build before the whole studio changes its process.",
      "A trial has a cost. For a while the business may run the new way and the old way together, and someone must monitor the results. Monitoring means checking whether the change is working: errors, time taken, employee confidence, customer complaints, and whether the expected benefit is starting to appear. The payoff is that a fault is found before every site is affected. A sudden switch can look faster, but a fault then hits the whole business at once.",
      {
        title: "Wider rollout is a decision",
        text: "Moving from the trial to everyone else should depend on what the trial showed. If the trial created long delays or strong resistance, fix the training and the plan before the next group starts."
      }
    ],
    [
      mc(
        "week-12-gradual",
        1,
        "What is the main reason to test a new system with one team before a wider rollout?",
        "Problems in training, compatibility or workload can be found and fixed while most of the business is still on the old method",
        [
          "A trial guarantees that every later site will have zero costs",
          "One team can stand in for legal testing, so no one needs to check results",
          "The old method must be destroyed on day one or the trial does not count"
        ],
        0,
        "Correct. A limited trial contains the damage. The business learns while most work continues in the familiar way.",
        "Not quite. A trial does not cancel later costs, and it only helps if someone checks the results. Keeping the old method available during the trial is part of the point."
      ),
      mc(
        "week-12-gradual",
        2,
        "A trial of drone drops on one housing estate causes missed deliveries and confused drivers. What is the most sensible next step?",
        "Pause the wider rollout, find out whether the cause is training, the route system or the drone process, and fix that before more estates are added",
        [
          "Roll out to the whole town immediately so the estate does not feel singled out",
          "Stop measuring missed deliveries so the trial looks successful",
          "Treat the missed deliveries as proof that drones can never be used anywhere"
        ],
        2,
        "Correct. Monitoring is there to guide the decision. A weak trial is a reason to fix the change, not to hide the figures or to expand the problem.",
        "Not quite. Expanding at once spreads the disruption. Hiding the figures removes the point of a trial. One troubled estate does not, by itself, prove the idea can never work after the cause is fixed."
      )
    ]
  ),

  build(
    "week-12-disruption",
    "Disruption to business operations",
    "Explain downtime, slower work and dependence on technology while a new system is introduced.",
    "Teaching",
    4,
    [
      "Operations are the everyday activities that keep the business running: serving customers, making or moving products, and keeping records. Introducing technology can interrupt those activities. There may be downtime, when a system or a workspace is unavailable. There may be a period of reduced productivity while people learn. If something fails halfway, orders, appointments or deliveries queue up.",
      "Dependence is a later drawback. Once the business relies on the new system and drops the old method, a fault stops the work. A shop that no longer keeps a paper fallback cannot sell if the new till is down. A depot that plans every route through one system cannot dispatch if that system is offline. This is an operational drawback. Detailed security and privacy risks belong to a later week. Here the point is the effect on the work itself.",
      {
        title: "Temporary does not mean harmless",
        text: "A morning of downtime can still lose sales, delay care or push deliveries into the next day. Say who waits and what the business cannot do during that time."
      }
    ],
    [
      mc(
        "week-12-disruption",
        1,
        "A warehouse closes its packing floor for a morning while robots are bolted down. Orders due out that morning miss the collection. What is this an example of?",
        "Disruption and downtime: installation stops normal operations, so customers' orders leave late",
        [
          "A pure benefit, because any installation automatically speeds the same morning's orders",
          "A software subscription, because the floor was closed",
          "Proof that the robots will have no further costs after lunch"
        ],
        1,
        "Correct. The installation stops the packing operation for a time, and the impact is late orders. That is a drawback even if the robots help later.",
        "Not quite. Closing the floor does not speed that morning's work, and it is not a software fee. Later costs can still exist after the robots are switched on."
      ),
      mc(
        "week-12-disruption",
        2,
        "Why is dependence on a new system an operational drawback?",
        "If the system fails and the old way of working has been removed, the business may be unable to serve customers until it is restored",
        [
          "Dependence means the system can never fail once it has been paid for",
          "A backup process makes downtime impossible, so it never needs planning",
          "Customers prefer to wait whenever a system is down, so sales are unaffected"
        ],
        0,
        "Correct. Relying on one system without a workable fallback turns a technical fault into a stoppage for the business.",
        "Not quite. Payment does not stop faults. A fallback has to be planned, and customers do not treat a stoppage as harmless. Dependence matters because work may stop with the system."
      ),
      mc(
        "week-12-disruption",
        3,
        "Which impact belongs with reduced productivity during implementation, rather than with a long-term benefit?",
        "In the first fortnight, employees complete fewer tasks per hour because they are still learning the new process",
        [
          "Six months later, the same team completes more tasks per hour than before",
          "Annual energy bills fall because a sensor switches machines off at night",
          "Customers in another region can now place orders online"
        ],
        3,
        "Correct. Fewer tasks per hour while people learn is a short-term drop in productivity. The other results are possible later benefits, which were the subject of Week 11.",
        "Not quite. More tasks later, lower energy bills and new online orders are benefits. The drawback is the slower rate while the new process is being learned."
      )
    ]
  ),

  build(
    "week-12-compatibility",
    "Compatibility with existing systems",
    "Explain the cost and disruption when new technology does not work with systems the business already has.",
    "Teaching",
    4,
    [
      "Compatibility means the new technology can work with what is already there: computers, networks, tills, stock systems, patient records or delivery software. If it cannot, the business pays for integration, replaces more equipment than it planned, or asks employees to run two processes. A drone system that cannot read the existing address list forces staff to type every address again. An artificial intelligence (AI) customer-service tool that cannot see orders will give answers employees then have to correct.",
      "Incompatibility is both a cost and a drawback. The cost is the extra work, software or hardware needed to bridge the gap. The drawback is delay, mistakes and frustration. Sometimes the honest decision is to delay the project until the existing system can cope, or to choose a technology that fits. Buying first and discovering the clash later is how budgets overrun.",
      {
        title: "Check the join before the purchase",
        text: "Ask what the new tool must read and update. If that list includes a system the business already depends on, compatibility is part of the investment decision, not a surprise for week two."
      }
    ],
    [
      mc(
        "week-12-compatibility",
        1,
        "A new booking system cannot share information with the clinic's existing patient records. What is the most likely impact?",
        "Staff type details into both systems, which costs time and creates a risk of mismatched records, unless the business pays to connect them",
        [
          "The two systems will start sharing data on their own because both are digital",
          "Patient records can be thrown away, because a new booking screen replaces the need for a history",
          "Incompatibility only affects video games, not clinics"
        ],
        2,
        "Correct. If the systems do not connect, people bridge the gap by hand or the business pays for integration. Either way there is a cost, and mistakes become more likely.",
        "Not quite. Digital systems do not automatically understand each other. Throwing away the history would harm patients. The clash is an operational problem for the clinic."
      ),
      mc(
        "week-12-compatibility",
        2,
        "Why can poor compatibility change an investment decision?",
        "The extra cost and the risk of errors may be large enough that a different technology, or a delay, is the better choice",
        [
          "Compatibility problems are free to solve, so they never change a decision",
          "A business should ignore its current systems once a new product is fashionable",
          "Errors between two systems always cancel each other out"
        ],
        0,
        "Correct. If connecting the new tool costs too much or risks the records the business relies on, the original plan may no longer be sensible.",
        "Not quite. Fixes are not free, and current systems still run the business. Errors between systems add risk, they do not cancel out."
      )
    ]
  ),

  build(
    "week-12-compare",
    "Comparing costs and benefits",
    "Use a fictional classroom example to see why a useful technology may not make money in its first year.",
    "Classification",
    6,
    [
      "Week 11 asked what a business might gain. This activity puts simple costs next to those gains. A technology can be worth considering and still lose money at first, because the setup is paid before the yearly savings arrive.",
      "Classroom example, with fictional figures, for a small warehouse adding Internet of Things (IoT) scanners and a cloud dashboard. Hardware costs £4,000. Installation and integration cost £3,000. Staff training costs £2,000. Those are the initial costs: £4,000 + £3,000 + £2,000 = £9,000.",
      "Each month the warehouse pays £500 for the software subscription and £100 for maintenance. That is £600 a month. Over a year it is £600 times 12 = £7,200. Those are the ongoing costs. The warehouse hopes to save £12,000 in the year from less wasted stock and less time spent counting.",
      "In the first year the total cost is £9,000 + £7,200 = £16,200. The first-year net financial benefit is £12,000 - £16,200 = -£4,200. The minus sign means the warehouse spends £4,200 more than it saves in year 1. In the second year there is no new initial spend. Ongoing costs are still £7,200 and the saving is still £12,000, so the net financial benefit is £12,000 - £7,200 = £4,800. That only holds if the figures stay the same and nothing else has to be bought.",
      {
        title: "Money is not the only drawback",
        text: "These figures ignore disruption, resistance and compatibility problems. A positive figure in year 2 does not prove the project is painless. It shows why a business looks past the first year before it decides."
      }
    ],
    [
      classify(
        "week-12-compare-q1",
        "Sort each line from the classroom example.",
        [
          { id: "initial", label: "Initial cost" },
          { id: "ongoing", label: "Ongoing cost" },
          { id: "saving", label: "Expected saving" }
        ],
        [
          { id: "f1", text: "Hardware: £4,000", correctCategoryId: "initial" },
          { id: "f2", text: "Installation and integration: £3,000", correctCategoryId: "initial" },
          { id: "f3", text: "Staff training: £2,000", correctCategoryId: "initial" },
          { id: "f4", text: "Monthly software subscription: £500", correctCategoryId: "ongoing" },
          { id: "f5", text: "Monthly maintenance: £100", correctCategoryId: "ongoing" },
          { id: "f6", text: "Expected annual savings: £12,000", correctCategoryId: "saving" }
        ],
        {
          correct: "Well sorted. The three setup amounts are initial costs. The monthly subscription and maintenance are ongoing. The £12,000 is a hoped-for saving, not a bill.",
          incorrect: "Not quite. Hardware, installation and the training course are paid to get started. The monthly software and maintenance bills return through the year. The £12,000 is the saving the warehouse hopes to make, so it is not a cost."
        }
      ),
      mc(
        "week-12-compare",
        2,
        "Which calculation gives the annual ongoing cost in the classroom example?",
        "£500 + £100 = £600 a month, then £600 times 12 = £7,200",
        [
          "£4,000 + £3,000 + £2,000 = £9,000",
          "£500 times 12 = £6,000, leaving out maintenance",
          "£12,000 - £9,000 = £3,000"
        ],
        1,
        "Correct. Add the two monthly bills first, then multiply by 12. That yearly ongoing cost is £7,200. The £9,000 figure is the initial cost, not the ongoing cost.",
        "Not quite. £9,000 adds the initial costs only. £6,000 forgets the £100 maintenance. £3,000 subtracts the initial cost from the saving and misses the ongoing bills. Add £500 and £100, then multiply £600 by 12."
      ),
      mc(
        "week-12-compare",
        3,
        "What is the first-year net financial benefit in the classroom example?",
        "A loss of £4,200, because first-year costs of £16,200 are higher than savings of £12,000",
        [
          "A gain of £4,800, which is the second-year figure",
          "A gain of £12,000, counting the savings and ignoring the costs",
          "A gain of £4,200, from swapping the sign on the first-year result"
        ],
        0,
        "Correct. Year 1 includes the £9,000 setup plus £7,200 ongoing costs. £12,000 minus £16,200 is -£4,200, so the warehouse is £4,200 worse off in money terms that year.",
        "Not quite. £4,800 is year 2, when the setup is not paid again. £12,000 ignores the costs. A gain of £4,200 flips the sign: the first year is a loss of £4,200."
      ),
      short(
        "week-12-compare-q4",
        "Using the classroom figures, explain why this warehouse can be worse off by £4,200 in year 1 and better off by £4,800 in year 2, if costs and savings stay the same. Say what this means for the investment decision.",
        "Mention initial costs and ongoing costs in your own words. Explain that the setup is paid in year 1 and is not paid again in year 2. Then say why a business might still hesitate, or might still go ahead. Do not copy the worked figures out as your whole answer. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-12-scenario-retail",
    "Retail: an AI customer service system",
    "Identify software costs, training needs and disruption when a retailer introduces an AI customer-service tool.",
    "Application",
    5,
    [
      "Riverside Retail sells homeware in shops and online. Customers wait too long for replies to questions about orders, returns and stock. The business wants to introduce an artificial intelligence (AI) customer-service system to answer common questions more quickly. Advisors would handle the conversations the system cannot finish.",
      "The system is a monthly cloud subscription. It must be connected to the order and stock systems or it will guess. Advisors need training so they know when to trust an answer and when to take over. During the trial, a wrong answer about returns could annoy a customer and pull advisors off other work to correct it. The benefit of faster replies only helps if these costs and drawbacks are planned for.",
      {
        title: "Stay with this scenario",
        text: "Think about software costs, training and disruption to customer service. Do not turn the answer into a security lesson. That topic comes later."
      }
    ],
    [
      mc(
        "week-12-scenario-retail",
        1,
        "Which set best matches the costs and drawbacks Riverside Retail should plan for?",
        "The subscription, work to connect the tool to order records, advisor training, and wrong answers that disrupt customers during the trial",
        [
          "Only the cost of building new shops, because customer service does not involve software",
          "A one-off headset purchase and no further effect on advisors",
          "Faster replies only, because an AI system cannot create any drawback"
        ],
        2,
        "Correct. The tool brings software costs, a training need and a real risk of poor answers while it is introduced. Faster replies are the hoped-for benefit, not the whole picture.",
        "Not quite. This project is not a building project or a headset purchase. Faster replies are the aim. The business still has to pay for the tool, connect it, train people and cope with mistakes during the trial."
      ),
      mc(
        "week-12-scenario-retail",
        2,
        "The AI tool cannot see live order records, so it tells a customer their parcel was delivered when it is still in the shop. What is the impact?",
        "Advisors must correct the mistake, the customer loses confidence, and the service is disrupted until the tool is connected properly or supervised",
        [
          "The mistake cancels the monthly subscription until the answer is corrected",
          "A fast reply still counts as good service, even when the delivery status is wrong",
          "The missing order link is only a hardware cost, so advisors do not need to step in"
        ],
        0,
        "Correct. A compatibility gap becomes a customer-service problem. Staff time is spent repairing trust, which is the opposite of the time the tool was meant to save.",
        "Not quite. A wrong delivery update does not cancel the bill, and it does harm the customer's confidence. The missing link to order records is a software integration problem with a direct effect on the team."
      ),
      mc(
        "week-12-scenario-retail",
        3,
        "Why do the advisors still need training if the AI system is supposed to answer the simple questions?",
        "They must know when an answer is unsafe to send, how to take over a conversation, and how their own job changes",
        [
          "Training is unnecessary because the system never makes a mistake",
          "Only the AI model needs examples, so the advisors' work stays identical",
          "Advisors should stop speaking to customers completely on the first day"
        ],
        3,
        "Correct. The system changes the advisors' role into checking, correcting and taking over. That is an employee-training need, separate from any training of the AI model.",
        "Not quite. The scenario expects mistakes and a human takeover. Advisors' work changes, so they need support even though the tool answers some questions itself."
      )
    ]
  ),

  build(
    "week-12-scenario-health",
    "Healthcare: robotic-assisted surgery",
    "Consider hardware, specialist training, maintenance and changed procedures in a hospital.",
    "Application",
    5,
    [
      "Meadowbank Hospital is considering robotic-assisted surgery for some planned operations. The aim is precise work and, the supplier claims, quicker recovery for some patients. The robot is large, expensive equipment. Theatre staff would work differently: a surgeon may control the robot from a console, and nurses would set up and clear a more complex room.",
      "The hardware cost does not stop at delivery. The theatre may need installation work, and the robot will need a maintenance contract and spare parts. Surgeons and theatre teams need specialist training before they operate on patients. Procedures, checklists and who does which task will change. If the hospital rushes that change, the drawback is delay or risk in the operating list, not a smoother day.",
      {
        title: "Costs in this scenario",
        text: "Keep the focus on equipment, specialist training, maintenance and the change to working procedures. The benefit is possible. It is not a reason to skip those costs."
      }
    ],
    [
      mc(
        "week-12-scenario-health",
        1,
        "Which cost is both a hardware cost and easy to miss if the hospital only budgets for the robot's purchase price?",
        "Installation in the theatre and a maintenance contract for servicing and parts",
        [
          "A social media campaign about the new robot",
          "The wages the hospital already pays for its normal reception team",
          "A monthly subscription for a game used in the staff room"
        ],
        1,
        "Correct. Putting the robot into the theatre and keeping it serviced are hardware costs beyond the purchase invoice.",
        "Not quite. Publicity, existing reception wages and an unrelated game are not the missing hardware costs. Installation and maintenance belong to the equipment."
      ),
      mc(
        "week-12-scenario-health",
        2,
        "Why is specialist training a serious cost here, rather than a short optional tour of the machine?",
        "The procedure and people's responsibilities change, and practising on a complex system takes time away from the operating list",
        [
          "Theatre staff can use any robot safely without practice because they already use phones",
          "Training the surgeons is the same task as training the robot's AI model, so one invoice covers both",
          "A maintenance contract teaches every nurse the new procedure automatically"
        ],
        2,
        "Correct. The work itself changes, so training has to be deep enough for safe practice. That time is a cost to the operating list as well as a course fee.",
        "Not quite. Existing clinical skill does not replace practice on this equipment. A service contract maintains the machine. It does not train the team. Training people and training a model are different costs."
      )
    ]
  ),

  build(
    "week-12-scenario-logistics",
    "Logistics: drones for local deliveries",
    "Consider equipment, maintenance, training and changes to delivery operations for a parcel company.",
    "Application",
    5,
    [
      "Northline Deliveries uses vans for local parcels. It wants to trial drones for light parcels on one housing estate, five mornings a week. The aim is faster short drops and less time spent by vans on those streets. Drivers and a small drone team would share the work. Vans would still cover parcels the drones cannot carry.",
      "The business would buy drones, batteries and a charging point. Those drones will need maintenance when parts wear out. Employees need training to prepare a drone, check the weather limits and deal with a failed flight. Operations change too: someone must decide which parcels leave the depot by drone, and what happens to a parcel if the drone cannot fly. Starting on one estate is a gradual trial. Rolling out to the whole town on day one would spread any problem.",
      {
        title: "Operations, not gadgets",
        text: "A grounded drone is a change to the delivery operation. The parcel still has to reach the customer, often by putting it back on a van at short notice."
      }
    ],
    [
      mc(
        "week-12-scenario-logistics",
        1,
        "Which combination best describes the costs Northline should expect?",
        "Drone equipment, a charging setup, maintenance, employee training, and time spent changing how parcels are sorted each morning",
        [
          "Only the fuel the vans already use, because drones replace every other cost",
          "A single software icon on the drivers' phones and no change to the depot",
          "Customer postage fees, which are income rather than a cost of introducing drones"
        ],
        0,
        "Correct. Equipment, upkeep, training and a changed sorting process are all part of introducing the drones.",
        "Not quite. Existing van fuel is not the drone project. A phone icon ignores the depot change. Postage customers pay is income, not the cost of bringing drones in."
      ),
      mc(
        "week-12-scenario-logistics",
        2,
        "High winds ground the drones on a trial morning. Parcels for that estate are still in the depot at 11:00. What is the operational drawback?",
        "The planned drone drops stop, so the team must fit those parcels back onto vans or customers receive them later",
        [
          "Those parcels can wait for the next calm morning, so the depot does not need another way to deliver them today",
          "A morning of grounded drones removes the need to maintain them later in the year",
          "One windy morning means the trial result can be ignored when deciding the next estate"
        ],
        3,
        "Correct. Dependence on the weather interrupts the new operation, and the business still has to complete the deliveries another way. That is disruption, and it is why a small trial matters.",
        "Not quite. The parcels still need a delivery that day, and the drones will still need maintenance. One windy morning is a reason to review the fallback before adding another estate."
      )
    ]
  ),

  build(
    "week-12-scenario-games",
    "Pixel Forge Games: virtual reality games",
    "Apply hardware, software, training and process changes to Pixel Forge Games planning VR games.",
    "Application",
    5,
    [
      "Pixel Forge Games builds games for ordinary screens. It is planning a virtual reality (VR) game. Developers and testers would need headsets. Several studio computers are not powerful enough, so some machines would be upgraded. The team would also need VR software licences on top of the tools they already pay for.",
      "Most of the developers have never shipped a VR game. They would need training, and early work would be slower while they learn. Testing would change too. Testers need space to move, shorter sessions because some people feel unwell, and new checks for comfort and controls. The studio's current checklist, written for screen games, would not cover those points. Art, code and test teams would have to agree the new working practices.",
      {
        title: "Link the cost to the studio",
        text: "Name the cost or drawback, why Pixel Forge would face it, and what it does to development or testing. A list of gadgets without that impact is not enough."
      }
    ],
    [
      mc(
        "week-12-scenario-games",
        1,
        "Which set is the most complete cost picture for Pixel Forge's VR plan?",
        "Headsets, upgraded development computers, VR software licences, developer training, and a changed testing process",
        [
          "Headsets only, because computers, licences, training and testing stay exactly as they are",
          "A new studio logo, because brand is the only cost of a new game type",
          "Lower costs in every area, because VR replaces the need for developers"
        ],
        1,
        "Correct. The plan touches equipment, the computers that run it, software permission, people's skills and the way testing works.",
        "Not quite. Existing computers may not be powerful enough, current licences may not cover VR, and people need to learn. A logo does not capture those costs, and VR does not remove the need for developers."
      ),
      mc(
        "week-12-scenario-games",
        2,
        "Why might testing become slower at the start of the VR project?",
        "Testers need new checks, suitable space and shorter sessions, and they are learning a process the old checklist does not describe",
        [
          "The headset runs the comfort checks itself, so testers do not need a new process",
          "Testing only slows down if the studio refuses to buy headsets",
          "The existing screen-game checklist already covers movement, space and how long a session should last"
        ],
        2,
        "Correct. The drawback is a change to the testing process plus a learning period. That can slow output even after the headsets have been bought.",
        "Not quite. The headset does not run the new checks by itself, and the old screen-game checklist does not cover movement and session length. The slowdown comes from those new checks and from people learning them."
      ),
      short(
        "week-12-scenario-games-q3",
        "Explain two costs or drawbacks Pixel Forge Games should plan for if it develops VR games. For each one, use this order: the cost or drawback, why it happens, and the impact on development or testing.",
        "Choose two different points, such as equipment, licences, training or the change to testing. Explain the impact on the studio in your own words. There is no model answer to copy. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  activity(
    "week-12-reflection",
    "Consolidation and reflection",
    "Explain costs and drawbacks of introducing an emerging technology, and how they affect an investment decision.",
    "Reflection",
    [
      heading("week-12-reflection-h", "Consolidation and reflection"),
      para(
        "week-12-reflection-p1",
        "This is formative practice. It is not official assignment evidence, and there is no model answer to copy. You are pulling the week together: hardware, software, training, change management and the effect on everyday work."
      ),
      para(
        "week-12-reflection-p2",
        "Choose a business and one emerging technology it might introduce. You may use Riverside Retail, Meadowbank Hospital, Northline Deliveries or Pixel Forge Games, or another business you know. Explain costs and drawbacks. Do not stop at a list of devices."
      ),
      callout(
        "week-12-reflection-c1",
        "What to include",
        "For each cost or drawback, say why it happens and the impact on the business. Include at least one people issue, such as training, resistance or support. Say how the costs and drawbacks could affect the decision to invest, including whether the benefit might arrive later than the bills. Security and privacy can wait for a later week."
      ),
      reflection(
        "week-12-reflection-q",
        "Choose a business and one emerging technology. Explain two costs or drawbacks of introducing it. For each one, explain why it happens and the impact on the business. Then explain how those costs and drawbacks could affect the decision to invest.",
        500,
        "Sentence starters: The business I chose is... The technology is... The first cost or drawback is... It happens because... The impact on the business is... The second cost or drawback is... It happens because... The impact is... These could affect the investment decision because... Write at least 500 characters. Paste is disabled."
      )
    ],
    8
  )
];

const activityIds = week12Activities.map((item) => item.id);

if (activityIds.length !== 25 || new Set(activityIds).size !== 25) {
  console.error(`Expected 25 unique week-12 activities, found ${activityIds.length}.`);
  process.exit(1);
}
if (!activityIds.every((id) => id.startsWith("week-12-"))) {
  console.error("All week-12 activity IDs must start with week-12-.");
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

const studentText = learnerStrings(week12Activities).join("\n");
const forbidden = [
  ["em dash", /\u2014/],
  ["en dash", /\u2013/],
  ["AC code", /AC\s*\d/i],
  ["learning outcome code", /\bLO\s*\d/i],
  ["Oakfield", /Oakfield/i],
  ["assignment-ready claim", /model answer to copy:/i]
];
for (const [label, pattern] of forbidden) {
  if (pattern.test(studentText)) {
    console.error(`Learner copy contains forbidden pattern: ${label}`);
    process.exit(1);
  }
}

const blockIds = [];
const positions = [];
for (const act of week12Activities) {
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
  console.error("Duplicate block ids in week 12.");
  process.exit(1);
}
for (const letter of ["a", "b", "c", "d"]) {
  if (!positions.includes(letter)) {
    console.error(`Correct answers never use option ${letter}.`);
    process.exit(1);
  }
}

const requiredFigures = ["£9,000", "£7,200", "£16,200", "-£4,200", "£4,800", "£12,000", "£4,000", "£3,000", "£2,000", "£500", "£100"];
for (const figure of requiredFigures) {
  if (!studentText.includes(figure)) {
    console.error(`Missing classroom figure ${figure}`);
    process.exit(1);
  }
}

const activitiesPath = path.join(ROOT, "activities.json");
const existing = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const preservedIds = existing.filter((item) => !String(item.id || "").startsWith("week-12-")).map((item) => item.id);
const withoutWeek12 = existing.filter((item) => !String(item.id || "").startsWith("week-12-"));
if (preservedIds.length !== withoutWeek12.length) {
  console.error("Refusing to rewrite existing activities.");
  process.exit(1);
}
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek12, ...week12Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-12-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-12-session",
    "0.1.0",
    {
      title: "Week 12 session",
      kind: "session",
      summary:
        "One 1.5-hour session on the costs and drawbacks of introducing emerging technologies, including hardware, software, training, change management and operational disruption.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-12", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-12");
weeks.push(
  envelope(
    "lp.content.week",
    "week-12",
    "0.1.0",
    {
      teachingWeek: 12,
      title: "Costs and Drawbacks of Emerging Technologies",
      status: "planned",
      professionalPractice: "Explain costs and drawbacks of introducing emerging technologies",
      route: "week-12/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-12-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-12")) curriculum.relationships.weeks.push("week-12");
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
let classificationItems = 0;
for (const act of week12Activities) {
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
