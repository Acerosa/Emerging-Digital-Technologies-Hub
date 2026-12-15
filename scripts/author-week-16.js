#!/usr/bin/env node
"use strict";

/**
 * Author Week 16: Emerging technology uses within a sector.
 * Week commencing 11 January 2027.
 * Internal mapping: learning outcome LO2, assessment criterion AC2.3
 * (how emerging technologies are used within a sector).
 * Criterion codes stay in this comment and are not written into learner-facing copy.
 *
 * Regenerates week-16 activities, session, week row and package.json.
 * Only week-16-* activities and the week-16 session/week rows are replaced.
 * All other weeks (including week-15-* and week-14-* if present) are preserved unchanged.
 *
 * Learner copy stays on the subject: name, description, practical use and reason,
 * then sector uses in healthcare, education, retail, financial services,
 * manufacturing, agriculture, logistics, games development and digital media.
 * Artificial intelligence supports clinicians and creative teams. It does not
 * independently replace them. Predictive maintenance is explained in plain language.
 * The final reflection gives a what, how, need, why, example and source structure.
 * It does not supply a completed answer.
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

const week16Activities = [
  build(
    "week-16-starter",
    "From a name to a practical use",
    "Tell a technology name apart from a description, a practical use and a reason.",
    "Starter",
    5,
    [
      "Saying the name of a technology is only the start. 'The hospital uses artificial intelligence' tells a reader the label. It does not say what the technology is, what staff do with it, or why the hospital needs that use. A useful explanation goes further than the name.",
      "A description says what the technology is, in plain language. A practical use says what people in that sector do with it. A reason links the use to a need, or to a change for the organisation, its staff or its customers. Strong explanations include the use and the reason. A list of names does not.",
      {
        title: "Four different jobs",
        text: "Name: artificial intelligence. Description: software that looks for patterns in data. Use: a radiographer uses it to highlight areas on a scan. Reason: so a doctor can review urgent images sooner, while still making the diagnosis."
      }
    ],
    [
      mc(
        "week-16-starter",
        1,
        "Why is the sentence 'The hospital uses artificial intelligence' a weak explanation of a technology use?",
        "It only names the technology, so a reader still does not know the practical use or the reason",
        [
          "Artificial intelligence is banned in every UK hospital, so the sentence cannot describe a real use",
          "A use is explained in full as soon as any technology name appears in a sentence",
          "Hospitals only need the purchase price, so no explanation of use is ever required"
        ],
        1,
        "Correct. A name is not a use. Readers still need the practical task and the need that task responds to.",
        "Not quite. The sentence is weak because it stops at the name. Hospitals do use this kind of software, and a price is not a substitute for explaining the use."
      ),
      mc(
        "week-16-starter",
        2,
        "Which sentence does more than name or describe a technology?",
        "Nurses use a wearable heart-rate log so they can notice worrying changes between appointments and ask a clinician to review them",
        [
          "The ward owns some wearables",
          "A wearable is a small device worn on the body that can record signals such as heart rate",
          "Wearables are one example of an emerging technology"
        ],
        3,
        "Correct. This sentence gives a practical use and a reason: review between appointments so a clinician can follow up.",
        "Not quite. Owning a device, defining it, or calling it emerging does not say what staff do with it or why."
      )
    ]
  ),

  build(
    "week-16-name-vs-describe",
    "Naming and describing a technology",
    "Separate a technology name from a plain-language description of what it is.",
    "Teaching",
    5,
    [
      "A name is a label, such as drone, cloud or radio frequency identification (RFID). A description says what that thing is and how it works, at a level a colleague new to the sector could follow. For RFID, a description is: a tag and a reader let a computer identify an item by radio signal, often without someone aiming a scanner at a barcode.",
      "Descriptions are useful, but they are still not uses. A description of a drone does not tell you whether a farmer is surveying crops or a warehouse is inspecting a roof. When you describe, stay with what the technology is. When you are ready to say who uses it and for what job, you have moved on to the practical use.",
      {
        title: "Description checklist",
        text: "Could this sentence still be true if nobody in the sector had switched the technology on? If yes, it is probably a description or a name, not a use."
      }
    ],
    [
      mc(
        "week-16-name-vs-describe",
        1,
        "Which sentence is a description of radio frequency identification, rather than a practical use?",
        "Radio frequency identification uses a tag and a reader so a computer can identify an item by radio signal, often without a direct line of sight",
        [
          "Shop staff use readers during the day to update which clothes are still on the shop floor",
          "The warehouse uses tags because manual stock counts were missing items before deliveries left",
          "The company has radio frequency identification"
        ],
        0,
        "Correct. This sentence explains what the technology is. The shop and warehouse sentences are uses or reasons, and the last sentence is only a name.",
        "Not quite. Staff updating stock is a use. Missing counts are a reason. Saying the company 'has' the technology is only a name."
      ),
      mc(
        "week-16-name-vs-describe",
        2,
        "A learner writes only: 'Greenacre Farm uses drones.' What is the main gap?",
        "The sentence names a technology but does not describe it, state the farm use, or give a reason",
        [
          "Drones cannot be described in words, so the sentence is already a full explanation",
          "Farms are not allowed to give a reason for any technology they use",
          "A name counts as a full reason whenever the technology is described as emerging"
        ],
        2,
        "Correct. The farm is named and the technology is named. What a drone is, what the farm does with it, and why, are all still missing.",
        "Not quite. Drones can be described, farms can explain their reasons, and the word emerging does not fill those gaps."
      )
    ]
  ),

  build(
    "week-16-use-vs-reason",
    "Use and reason",
    "Explain a practical use and the need or change that makes the use matter.",
    "Teaching",
    7,
    [
      "A practical use answers: who does what with the technology, in this sector? 'Maintenance staff check vibration readings from sensors on a motor' is a use. It names people, the technology in action, and the job.",
      "A reason answers: why that job matters here. 'They check the readings because an unexpected stop on the line can waste a shift of output' is a reason. It ties the use to a factory need. You can have a correct use with a weak reason, or a plausible need with no actual use. Better answers include both.",
      {
        title: "Use then reason",
        text: "Write the action first, then the need. Example shape: Staff do X with the technology, so that Y changes for the organisation, the workforce or the customer."
      }
    ],
    [
      mc(
        "week-16-use-vs-reason",
        1,
        "Which sentence best gives a reason for a practical use?",
        "The factory checks vibration sensors before parts fail, because an unexpected stop on the line costs hours of lost output",
        [
          "The factory has sensors on some of its machines",
          "A sensor is a device that measures something such as heat or movement",
          "Sensors are used in factories, schools and hospitals"
        ],
        1,
        "Correct. The sentence includes the use and a reason linked to lost output. The other sentences name, define or stay very general.",
        "Not quite. Owning sensors, defining them, or listing sectors does not explain why this factory checks them."
      ),
      short(
        "week-16-use-vs-reason-q2",
        "A student writes: 'The factory uses the Internet of Things.' Explain why that sentence only names the technology. Then write one sentence that gives a practical factory use, and one sentence that gives a reason linked to a factory need.",
        "Say what is missing from the name-only sentence. Then add a use (who does what) and a reason (the need or the change). You do not need a real company name. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-sort-statements",
    "Sort name, description, use and reason",
    "Classify statements as a name, a description, a practical use or a reason.",
    "Classification",
    6,
    [
      "People often mix four kinds of sentence. A name only gives the label. A description says what the technology is. A practical use says what people do with it in a situation. A reason says why that use is needed or what it changes.",
      "Sort the wording you are given, not the technology you recognise. Two sentences can be about virtual reality and still do different jobs. One might only name it. Another might explain a training use. Read the whole sentence before you choose.",
      {
        title: "Ask what the sentence actually does",
        text: "If you removed the sector and the sentence would still make sense as a definition, choose description. If it says why the use is worth doing, choose reason."
      }
    ],
    [
      classify(
        "week-16-sort-statements-q1",
        "Sort each sentence as a name only, a description, a practical use or a reason.",
        [
          { id: "name", label: "Name only" },
          { id: "describe", label: "Description" },
          { id: "use", label: "Practical use" },
          { id: "reason", label: "Reason" }
        ],
        [
          {
            id: "nu1",
            text: "The hospital uses virtual reality.",
            correctCategoryId: "name"
          },
          {
            id: "nu2",
            text: "Virtual reality uses a headset to place a person inside a computer-made world.",
            correctCategoryId: "describe"
          },
          {
            id: "nu3",
            text: "Student nurses practise a patient conversation in a virtual reality ward before they meet real patients.",
            correctCategoryId: "use"
          },
          {
            id: "nu4",
            text: "The training team uses the simulation because an early mistake on a real ward could harm a patient.",
            correctCategoryId: "reason"
          },
          {
            id: "nu5",
            text: "Radio frequency identification uses a tag and a reader to identify an item by radio signal.",
            correctCategoryId: "describe"
          },
          {
            id: "nu6",
            text: "Maintenance staff check vibration readings sent from sensors fitted to a factory motor.",
            correctCategoryId: "use"
          }
        ],
        {
          correct:
            "Well sorted. Labels and definitions are not yet uses. A use says what people do. A reason says why that action matters in the sector.",
          incorrect:
            "Not quite. 'The hospital uses virtual reality' and similar labels are names. A headset or tag explanation is a description. Practising in a ward, or checking vibration readings, is a use. Harm to a patient is a reason."
        }
      ),
      mc(
        "week-16-sort-statements",
        2,
        "Why should an explanation of a sector use include both a practical use and a reason?",
        "The use shows what people do with the technology, and the reason shows the need or the change that makes that use matter",
        [
          "A reason replaces the need to say what anyone actually does with the technology",
          "Naming the technology already includes every use and every reason",
          "A use and a reason are the same kind of sentence, so either label covers both"
        ],
        0,
        "Correct. Readers need the action and the point of the action. One without the other leaves a gap.",
        "Not quite. A reason does not replace the use, a name does not contain both, and the two sentences do different jobs."
      )
    ]
  ),

  build(
    "week-16-health-uses",
    "Healthcare uses of emerging technology",
    "Explain healthcare uses of wearables, cloud systems, robotics and virtual reality.",
    "Teaching",
    6,
    [
      "Healthcare uses emerging technology to notice changes sooner, share information between authorised staff, and let people practise difficult tasks more safely. A wearable can send glucose or heart-rate readings to a care team between visits. A cloud system can let authorised clinicians at two sites open the same up-to-date notes. A surgeon can control a robot to assist precise movements. Student nurses can practise in a virtual reality (VR) ward before they work with real patients.",
      "These are supports for care, not a replacement for it. A wearable does not decide treatment. A surgical robot does not choose the operation. A VR ward is a practice setting, not a real patient. Someone with clinical responsibility still interprets the information and decides what to do.",
      {
        title: "State the clinical job",
        text: "Name the person and the task. 'A diabetes nurse reviews wearable glucose patterns between appointments' is a use. 'The clinic owns wearables' is not."
      }
    ],
    [
      mc(
        "week-16-health-uses",
        1,
        "Which is the clearest practical use of a wearable in healthcare?",
        "A patient shares glucose readings from a wearable sensor so the diabetes team can review patterns between clinic visits",
        [
          "A wearable is defined as any device the clinic bought more recently than last year",
          "The clinic has stored several unused wearables in a cupboard",
          "The wearable cancels every face-to-face appointment and treats the patient alone"
        ],
        2,
        "Correct. Sharing readings for the diabetes team to review is a practical use with a clear healthcare job.",
        "Not quite. A definition, unused stock, or a claim that the device treats people alone does not describe a sound clinical use."
      ),
      mc(
        "week-16-health-uses",
        2,
        "How is a surgical robot typically used in an operating theatre?",
        "A surgeon controls the robot to assist with precise movements, and the surgeon remains responsible for the operation",
        [
          "The robot chooses the operation and completes it overnight with no clinical staff present",
          "The robot is only a waiting-room display and is never used in surgery",
          "The robot writes prescriptions for the whole hospital without any review"
        ],
        3,
        "Correct. In this use the robot assists a surgeon. Responsibility for the operation stays with the surgeon.",
        "Not quite. The robot does not run surgery or prescribing alone, and it is more than a waiting-room display when it is used in theatre."
      )
    ]
  ),

  build(
    "week-16-clinician-judgement",
    "Clinicians stay responsible",
    "Explain healthcare uses of artificial intelligence without claiming it replaces clinicians.",
    "Teaching",
    8,
    [
      "Artificial intelligence (AI) in healthcare is often used to spot patterns or to speed up routine preparation. A tool might highlight areas on a scan for a radiologist to look at, or draft a clinic letter for a clinician to edit. That can help busy teams queue urgent work and spend less time on repetitive wording.",
      "The tool does not independently replace clinicians. It does not take on the duty to diagnose, prescribe or decide that a patient is safe to go home. Those decisions need training, context and a named professional who is accountable. A careful explanation says what the tool does, what the clinician still does, and why that split matters for the patient.",
      {
        title: "Support is not a substitute",
        text: "Write: the tool highlights or drafts; the clinician checks and decides. Avoid claims that AI runs a clinic on its own."
      }
    ],
    [
      mc(
        "week-16-clinician-judgement",
        1,
        "An artificial intelligence tool highlights areas on a medical scan. What is an accurate description of this use?",
        "It can draw attention to patterns for a clinician to review, but it does not independently replace the clinician's diagnosis",
        [
          "It can discharge patients and prescribe treatment with no human review at all",
          "It is useful only when staff promise never to look at the scan themselves",
          "It removes the need for radiographers, nurses and doctors in that department"
        ],
        0,
        "Correct. Highlighting patterns can help a clinician look carefully. The diagnosis still belongs to the clinician.",
        "Not quite. The tool does not take over discharge, prescribing or the whole clinical team, and hiding the scan from staff would waste the point of the review."
      ),
      mc(
        "week-16-clinician-judgement",
        2,
        "Why is it unsafe to say that artificial intelligence independently replaces clinicians?",
        "Diagnosis and treatment need clinical training, context and accountability that the tool does not take over on its own",
        [
          "Artificial intelligence is never used for any task in healthcare",
          "Clinicians are replaced in full as soon as any clinical software is switched on",
          "Scan tools are reliable only when no qualified person is allowed to check them"
        ],
        1,
        "Correct. The software can support a task. It does not independently replace clinicians or the responsibility they hold.",
        "Not quite. Healthcare teams do use these tools. Switching software on does not remove clinicians, and an unchecked tool is not the safe version of this use."
      ),
      short(
        "week-16-clinician-judgement-q3",
        "A clinic is considering an artificial intelligence tool that highlights possible issues on scan images. Explain how staff could use the tool, and why a clinician must still make the diagnosis.",
        "Include the practical use (highlighting for review) and the limit (the tool does not independently replace clinicians). Mention the patient or the clinic as the reason the human decision matters. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-education-uses",
    "Education uses of emerging technology",
    "Explain education uses of virtual reality, cloud software and classroom robotics.",
    "Teaching",
    6,
    [
      "Education uses similar technologies for a different need: helping learners understand something, practise a skill, or share work. Virtual reality (VR) can let a history class explore a reconstructed site, then discuss the evidence with a teacher. Cloud software can hold the lesson, the shared documents and the teacher's feedback in one place so a class can work in the room or from home. A small programmable robot can make sequencing visible in a computing lesson.",
      "The teacher still designs the learning and judges what good work looks like. A headset does not replace a discussion. A cloud folder does not mark understanding by itself. A classroom robot is a teaching aid, not a substitute for the teacher. Say what the learner does, and what the teacher still does.",
      {
        title: "Different need from a hospital",
        text: "A VR ward in nurse training is about safe clinical practice. A VR history site is about understanding the past. The headset may be similar. The sector use is not."
      }
    ],
    [
      mc(
        "week-16-education-uses",
        1,
        "Which example is a practical education use of virtual reality?",
        "History students explore a reconstructed site in a headset, then discuss the evidence with their teacher",
        [
          "The college owns a headset that stays locked in a cupboard with no lesson planned",
          "Virtual reality means the teacher no longer needs to teach the subject",
          "A definition of a headset, with no learners using it, already counts as a lesson"
        ],
        3,
        "Correct. Learners use the headset for a subject task, and the teacher still leads the discussion.",
        "Not quite. Unused equipment, removing the teacher, or a definition with no lesson is not an education use."
      ),
      mc(
        "week-16-education-uses",
        2,
        "How can cloud software support a class without replacing the teacher?",
        "Students and staff can share documents and feedback online, while the teacher still plans the learning and judges progress",
        [
          "The cloud marks every essay and no teacher ever needs to read the work",
          "Cloud software can be used by banks only, so colleges cannot share class files",
          "Putting a file online removes the need to explain the task to the class"
        ],
        2,
        "Correct. Sharing work and feedback is the use. Planning and judgement stay with the teacher.",
        "Not quite. Colleges can use cloud software. Online files do not mark learning by themselves or replace an explanation of the task."
      )
    ]
  ),

  build(
    "week-16-health-education-sort",
    "Sorting healthcare and education uses",
    "Classify practical uses as healthcare or education.",
    "Classification",
    8,
    [
      "The same family of technology can serve healthcare or education. Sort by the job being done, not by the gadget. A robot controlled by a surgeon is a healthcare use. A small robot used so a computing class can see the order of instructions is an education use.",
      "Virtual reality (VR) is a common mix-up. Nurse training in a simulated ward is healthcare education for clinical work: in this sort, treat a clinician practising patient care as healthcare. A history class visiting a reconstructed fort is education. Cloud notes for a care team are healthcare. A cloud classroom for student work is education.",
      {
        title: "Look at the person and the job",
        text: "Ask who is acting and what they are trying to achieve. A diabetes nurse reviewing glucose is not running a history lesson. A teacher collecting homework is not treating a patient."
      }
    ],
    [
      classify(
        "week-16-health-education-sort-q1",
        "Sort each practical use as healthcare or education.",
        [
          { id: "health", label: "Healthcare" },
          { id: "education", label: "Education" }
        ],
        [
          {
            id: "he1",
            text: "A diabetes nurse reviews glucose patterns from a patient's wearable between clinic visits",
            correctCategoryId: "health"
          },
          {
            id: "he2",
            text: "A history class explores a reconstructed fort using virtual reality headsets and then discusses the sources",
            correctCategoryId: "education"
          },
          {
            id: "he3",
            text: "A surgeon controls a robot arm to assist precise movements during an operation",
            correctCategoryId: "health"
          },
          {
            id: "he4",
            text: "A computing class uses a small robot to learn how the order of instructions changes what the robot does",
            correctCategoryId: "education"
          },
          {
            id: "he5",
            text: "Authorised clinicians at two sites open the same care notes through a cloud system",
            correctCategoryId: "health"
          },
          {
            id: "he6",
            text: "A teacher shares a lesson and collects student work in a cloud classroom",
            correctCategoryId: "education"
          }
        ],
        {
          correct:
            "Well sorted. Clinical review, surgery and shared care notes are healthcare. History VR, classroom robots and shared lessons are education.",
          incorrect:
            "Not quite. Sort by the job. Patient readings, surgery and care notes are healthcare. A history lesson, a computing class and collecting student work are education."
        }
      ),
      short(
        "week-16-health-education-sort-q2",
        "Give one healthcare use of a wearable and one education use of virtual reality. For each, state the practical use and the need it responds to.",
        "Write two short pairs. Each pair needs a use (who does what) and a need (why that sector wants it). Do not only name the technology. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-retail-uses",
    "Retail uses: recommendations, tags and payments",
    "Explain retail uses of recommendations, radio frequency identification and contactless payment.",
    "Teaching",
    6,
    [
      "Shops use emerging technology to help customers find products, to know what is still in stock, and to take payment with less delay. A recommendation tool looks at items a customer has viewed or bought and suggests related products. Radio frequency identification (RFID) tags on products or boxes can be read so staff can update stock without scanning every barcode by hand. Contactless payment lets a customer tap a card or phone at the till.",
      "These jobs are easy to muddle because they can happen in the same building. A recommendation does not count the stock. An RFID stock tag is not the tap that takes payment. Many contactless payments use near-field communication (NFC), a very short-range radio link at the till. An RFID stock read is for identifying goods. Say which job you mean.",
      {
        title: "One technology, one shop job",
        text: "Recommendations help discovery. RFID helps stock control. A contactless tap takes payment. A strong answer names the job, not only the shop."
      }
    ],
    [
      mc(
        "week-16-retail-uses",
        1,
        "What is a practical retail use of a recommendation tool?",
        "The website suggests products linked to items a customer has viewed or bought, to help them find relevant goods",
        [
          "The tool renames the shop and does not look at any products or customer activity",
          "The tool counts stock by reading a radio tag in the stockroom",
          "The tool sets the shop rent and the staff rota without using any product information"
        ],
        0,
        "Correct. Suggesting relevant products from browsing or purchase history is the retail use of a recommendation tool.",
        "Not quite. Recommendations are about finding products. They are not a stock-tag count, a rent decision, or a rename with no data."
      ),
      mc(
        "week-16-retail-uses",
        2,
        "How does radio frequency identification support stock control in a shop?",
        "Tags on products or boxes can be read so staff can see what is still in stock without scanning every barcode by hand",
        [
          "The customer taps the tag on the till pad to pay for a basket of goods",
          "The tags mean the shop no longer needs to sell anything at all",
          "The tags are used only to play background music on the shop floor"
        ],
        2,
        "Correct. The retail stock use is identifying goods more quickly than a full manual barcode count.",
        "Not quite. Paying at the till is a different use. Tags do not remove sales, and they are not a music system."
      )
    ]
  ),

  build(
    "week-16-finance-uses",
    "Financial services: fraud checks and automation",
    "Explain how banks use pattern checks and automation, with staff still reviewing unusual cases.",
    "Teaching",
    7,
    [
      "Financial services use software to handle huge numbers of routine events and to notice payments that look out of place. Fraud-detection tools compare a card payment with the customer's usual pattern. A purchase in another country minutes after a local one might be flagged. The flag means 'look at this'. It does not, by itself, prove that the customer has committed fraud. A member of staff, or a check with the customer, should review the alert.",
      "Automation is a different use. Standing orders, card payments and simple balance updates can be processed by software because the instruction is routine and the data is already there. When a case is unusual, a complaint is serious, or a decision has a large effect on the customer, a trained member of staff should review it. Faster processing is the benefit. An unchecked accusation, or a fully hands-off decision on a difficult case, is not a sound description of the use.",
      {
        title: "Flag is not a verdict",
        text: "Say what the software notices, then say what a person does next. That is the practical use in a bank or card team."
      }
    ],
    [
      mc(
        "week-16-finance-uses",
        1,
        "What is a sound use of fraud-detection software on card payments?",
        "The software flags transactions that do not match the customer's usual pattern, so staff can review them",
        [
          "Every flagged payment is treated as proof that the customer committed fraud",
          "The software chooses the clothing display in a shop window",
          "Staff guess which payments to check and never use the payment data"
        ],
        1,
        "Correct. The use is to highlight unusual payments for review. A flag is a prompt to look, not a finished verdict.",
        "Not quite. A flag is not proof of fraud, the tool is not a shop-window designer, and guessing would ignore the pattern data the software is there to use."
      ),
      short(
        "week-16-finance-uses-q2",
        "Explain how a bank might use software to detect possible card fraud, and why a member of staff should still review an alert before treating the customer as having done something wrong.",
        "Describe the pattern check in plain language, then explain the staff review. Make clear that an alert is not the same as proof. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-retail-finance-sort",
    "Sorting retail and financial services uses",
    "Classify uses as retail or financial services, including the difference between stock tags and taking payment.",
    "Classification",
    6,
    [
      "Retail and financial services meet at the till, so the uses need a careful sort. Market Street Retail might suggest products, count clothes with radio frequency identification (RFID), and let customers tap to pay so the queue moves. Clearwater Bank might flag an odd card payment, process a routine bill payment, or use an assistant tool for a simple balance question.",
      "Put the example where the job sits. Helping a shop know what is on the rail is retail. Reviewing an unusual card pattern is financial services. A tap at Market Street's till is the shop taking payment, even though a bank is also involved behind the scenes. Do not sort that tap as if it were the bank's fraud review.",
      {
        title: "Same radio idea, different job",
        text: "An RFID stock tag identifies goods. A contactless tap takes payment, often using near-field communication (NFC). Sort the sentence by the job it describes."
      }
    ],
    [
      classify(
        "week-16-retail-finance-sort-q1",
        "Sort each use as retail or financial services.",
        [
          { id: "retail", label: "Retail" },
          { id: "finance", label: "Financial services" }
        ],
        [
          {
            id: "rf1",
            text: "A shop website suggests products linked to items the customer has already viewed",
            correctCategoryId: "retail"
          },
          {
            id: "rf2",
            text: "Staff read radio frequency identification tags on clothing to see what is still on the shop floor",
            correctCategoryId: "retail"
          },
          {
            id: "rf3",
            text: "Market Street Retail lets customers tap a card at the till so the lunchtime queue moves faster",
            correctCategoryId: "retail"
          },
          {
            id: "rf4",
            text: "Clearwater Bank flags a card payment that does not match the customer's usual spending so a member of staff can review it",
            correctCategoryId: "finance"
          },
          {
            id: "rf5",
            text: "Bank software completes a routine bill payment that matches an instruction the customer has already set up",
            correctCategoryId: "finance"
          },
          {
            id: "rf6",
            text: "A bank assistant tool answers a simple balance question and passes a complaint to a member of staff",
            correctCategoryId: "finance"
          }
        ],
        {
          correct:
            "Well sorted. Product suggestions, clothing tags and the shop's tap-to-pay queue are retail uses. Fraud review, routine bill payments and balance or complaint handling are financial services uses.",
          incorrect:
            "Not quite. The shop's discovery, stock and till-queue examples are retail. The bank's alerts, routine payments and assisted balance questions are financial services. A till tap is not the same job as a fraud review."
        }
      ),
      mc(
        "week-16-retail-finance-sort",
        2,
        "Why is a contactless tap at a supermarket till a different use from an RFID stock tag?",
        "The tap takes a payment, while the stock tag helps identify goods. Both can involve radio signals, but the job is not the same",
        [
          "They are the same use because both can happen inside a shop building",
          "Stock tags are the tool a bank uses to approve a mortgage application",
          "A contactless tap is how staff count how many shirts are in the stockroom"
        ],
        3,
        "Correct. Payment and stock identification are different uses, even when both rely on radio technology.",
        "Not quite. Sharing a building does not make the jobs identical. Stock tags are not a mortgage decision, and a payment tap is not a stockroom count."
      )
    ]
  ),

  build(
    "week-16-shop-and-bank",
    "A shop and a bank",
    "Match recommendation, tagging and fraud-review uses to the need each organisation actually has.",
    "Application",
    8,
    [
      "Market Street Retail has two problems. Popular sizes sell out on Saturday before staff finish a paper stock count, and the website shows the same homepage to everyone, so customers struggle to find related products. Clearwater Bank has a different problem. Card payments are fast, but some of them do not match how the customer usually spends, and the bank does not want to accuse someone before a person has looked.",
      "The shop does not fix stock accuracy by installing a games headset. The bank does not prove fraud by reading clothing tags. Choose the use that responds to the need in front of you, then say what a person still has to do.",
      {
        title: "Need first",
        text: "Stock accuracy points towards radio frequency identification. Finding related goods points towards recommendations. Unusual payments point towards a fraud check plus staff review."
      }
    ],
    [
      mc(
        "week-16-shop-and-bank",
        1,
        "Market Street Retail wants fewer wrong stock counts on busy Saturdays. Which use matches that need?",
        "Read radio frequency identification tags on clothing so the system can update what is still on the shop floor",
        [
          "Install a games headset so staff can play during the stock count",
          "Ask the bank's fraud tool to design the next clothing range",
          "Print a model of the shop logo and treat the model as if it were a stock count"
        ],
        0,
        "Correct. The need is knowing which clothes are still there. Reading item tags responds to that stock problem.",
        "Not quite. A headset, a fraud tool and a logo model do not tell the shop which sizes are still on the floor."
      ),
      mc(
        "week-16-shop-and-bank",
        2,
        "Clearwater Bank's software flags a card payment in another country minutes after a local one. What should happen next?",
        "A trained member of staff should review the alert, because a flag means the payment looks unusual, not that fraud is already proven",
        [
          "The customer should be told they are guilty of fraud with no further check",
          "The alert can be ignored, because a payment in another country can never be unusual",
          "The shop's clothing-tag reader should decide whether the payment is fraud"
        ],
        2,
        "Correct. The software has done the flagging job. A person still needs to review it before anyone treats the customer as being at fault.",
        "Not quite. A flag is not a verdict, unusual location patterns are worth a look, and a clothing reader is the wrong tool for a card alert."
      ),
      short(
        "week-16-shop-and-bank-q3",
        "Market Street Retail wants product recommendations and radio frequency identification stock tags. Explain one practical use of each technology and one reason the shop might need that use.",
        "Cover both technologies. For each, say what staff or customers do with it and the shop need it responds to. Do not describe the bank's fraud tool as if it counted stock. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-predictive-maintenance",
    "Predictive maintenance in plain language",
    "Explain predictive maintenance as acting on warning signs before a machine breaks down.",
    "Teaching",
    8,
    [
      "Predictive maintenance means using sensors and software to spot signs that a machine may fail soon, so engineers can repair it before it breaks down. Sensors might measure vibration, temperature or how many hours a motor has run. The software compares those readings with the machine's normal pattern. If the pattern looks like a part is wearing out, the team gets a warning and can plan the repair.",
      "This is different from two older approaches. Reactive maintenance waits until something has already failed, then rushes the repair while the line is stopped. Planned maintenance on a fixed calendar changes parts on a set date even when the readings are still normal. Predictive maintenance uses the evidence from the machine to choose a better moment: before the breakdown, and not only because the calendar says so.",
      {
        title: "Say it to an apprentice",
        text: "The sensors watch the machine. The software looks for a worrying pattern. People then book the repair. The software does not walk onto the factory floor and replace the part by itself."
      }
    ],
    [
      mc(
        "week-16-predictive-maintenance",
        1,
        "What does predictive maintenance mean in a factory?",
        "Sensors and software look for signs that a machine may fail soon, so engineers can service it before it breaks down",
        [
          "Engineers wait until the machine has already stopped, then start looking for the fault",
          "Parts are changed every Monday even when the readings are normal and there is no other reason",
          "The software forecasts next season's menu for the factory canteen"
        ],
        3,
        "Correct. Predictive maintenance uses condition readings so the repair can happen before a breakdown.",
        "Not quite. Waiting for a stop is reactive. Changing parts only because of the calendar ignores the readings. A canteen menu is not maintenance."
      ),
      mc(
        "week-16-predictive-maintenance",
        2,
        "Which example shows predictive maintenance rather than a fixed calendar service?",
        "A motor's vibration rises above its normal pattern, so the team plans a bearing change before the line stops",
        [
          "The team replaces every belt on the first day of each month and never looks at sensor readings",
          "The team acts only after smoke is pouring from the machine",
          "The team switches the sensors off so the readings cannot change the plan"
        ],
        1,
        "Correct. The decision follows a changed vibration pattern, and the repair is planned before the stoppage.",
        "Not quite. A fixed monthly swap ignores the evidence. Waiting for smoke is too late. Switching sensors off removes the information predictive maintenance needs."
      ),
      short(
        "week-16-predictive-maintenance-q3",
        "Explain predictive maintenance in your own words to a new apprentice. Include what is measured, what the software looks for, and why the factory would act before a breakdown.",
        "Use plain language. Cover a measurement such as vibration or temperature, the idea of a pattern that looks wrong, and the reason for repairing before the machine stops. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-factory-uses",
    "Robotics, sensors and printing in manufacturing",
    "Explain factory uses of robotics, the Internet of Things, artificial intelligence checks and three-dimensional printing.",
    "Teaching",
    6,
    [
      "Manufacturers use emerging technology to repeat heavy or precise work, to watch machines, and to try a design before a long production run. A robot arm might weld the same joint all shift, while people program it, maintain it and deal with unusual faults. Internet of Things (IoT) sensors can send temperature or vibration from the line into predictive maintenance. An artificial intelligence (AI) camera can flag visual defects for a person to confirm.",
      "Three-dimensional (3D) printing builds an object in layers from a digital design. Factories often use it for prototypes and for some custom or spare parts, so the team can check a shape before committing to expensive tooling. It does not, by itself, replace a whole high-volume production line. People still decide the design, the quality standard and what to do when the robot or the printer stops.",
      {
        title: "People stay in the loop",
        text: "Robots, sensors, cameras and printers change the task. They do not remove the need for programmers, maintenance staff and quality decisions."
      }
    ],
    [
      mc(
        "week-16-factory-uses",
        1,
        "Which is a realistic use of robotics on a production line?",
        "A robot arm repeats a heavy weld while people program it, maintain it and deal with unusual faults",
        [
          "The robot writes the company's contracts and dismisses the maintenance team on its own",
          "Robotics means the factory no longer needs electricity to run the line",
          "The robot is useful only as a reception decoration and never handles parts"
        ],
        0,
        "Correct. Repeating a heavy, precise weld is a realistic robotics use, with people still programming, maintaining and handling exceptions.",
        "Not quite. The robot does not run the legal or staffing side of the company, it does not remove the need for power, and a decoration is not a production use."
      ),
      mc(
        "week-16-factory-uses",
        2,
        "Why might a manufacturer use three-dimensional printing for a prototype?",
        "It can build a test part from a digital design in layers, so the team can check the shape before a full production run",
        [
          "It automatically produces millions of finished goods with no design file and no checks",
          "It is the tool a parcel firm uses to show a customer where a van is",
          "Printed parts cannot have faults, so quality checks become unnecessary"
        ],
        2,
        "Correct. A prototype lets the team test the design before they commit to high-volume production.",
        "Not quite. 3D printing still needs a design, it is not van tracking, and printed parts can still be wrong, so checks still matter."
      )
    ]
  ),

  build(
    "week-16-farm-and-freight",
    "Farms, drones and parcel tracking",
    "Explain realistic agriculture and logistics uses, including what drones have not replaced.",
    "Teaching",
    6,
    [
      "On a farm, the need is often to see a large area and decide where to act. A drone can photograph a field so the farmer can spot patches that look dry, weedy or diseased. Internet of Things (IoT) soil sensors can report moisture so water is used where the soil needs it, rather than across the whole field by habit. The farmer still decides what to plant, treat or harvest. The drone does not bring the crop in.",
      "In logistics, the need is often to know where a thing is and to move it reliably. Parcel scans and vehicle tracking update customers and help a depot plan the next stop. Radio frequency identification (RFID) on pallets can show which aisle a shipment is in. Some firms use drones to inspect a roof or yard, and a few trial small deliveries. Most everyday parcels in the UK still travel by van or lorry. Do not describe drones as if they had replaced delivery drivers.",
      {
        title: "Trial is not the whole sector",
        text: "If a use is a trial, say so. A roof inspection drone and a nationwide claim that vans have disappeared are not the same statement."
      }
    ],
    [
      mc(
        "week-16-farm-and-freight",
        1,
        "What is a realistic farm use of a drone?",
        "The drone photographs the field so the farmer can see dry or diseased patches and decide what to do next",
        [
          "The drone harvests, sells and delivers the whole crop with no farmer involved",
          "The drone prints spare parts for the tractor while it is flying",
          "The drone replaces soil, weather and the farmer's judgement about the crop"
        ],
        1,
        "Correct. The practical use is a field survey that gives the farmer information. The farmer still decides the next action.",
        "Not quite. A survey drone is not a harvester, a printer or a replacement for the farmer's decision."
      ),
      mc(
        "week-16-farm-and-freight",
        2,
        "Which logistics use of tracking is the most accurate for a typical UK parcel firm today?",
        "Scans and vehicle tracking show where a parcel is, while most everyday parcels still move by van or lorry",
        [
          "Delivery drones have already replaced drivers for almost every UK household parcel",
          "Tracking numbers are used on farms to decide how much water a field needs",
          "A parcel scan does the same job as a clinician reading a medical image"
        ],
        3,
        "Correct. Tracking is widespread. Drone delivery is not the normal method for everyday UK parcels.",
        "Not quite. Driver replacement is too strong a claim. Field watering and medical images are different sector jobs."
      )
    ]
  ),

  build(
    "week-16-industry-sort",
    "Sorting factory, farm and logistics uses",
    "Classify uses as manufacturing, agriculture or logistics.",
    "Classification",
    8,
    [
      "Manufacturing, agriculture and logistics can share robots, sensors, drones and tags. Sort by the sector job. Welding car doors is manufacturing. Photographing a wheat field is agriculture. Updating a parcel tracking page is logistics.",
      "Drones and radio frequency identification (RFID) will appear more than once across the sector, so read the place and the purpose. A drone over a crop is not a pallet in a warehouse. A 3D-printed prototype bracket is not a customer waiting for a delivery scan.",
      {
        title: "Place plus purpose",
        text: "Factory floor, field or depot is a clue. The purpose confirms it: make or test a part, tend a crop, or move and find a shipment."
      }
    ],
    [
      classify(
        "week-16-industry-sort-q1",
        "Sort each use as manufacturing, agriculture or logistics.",
        [
          { id: "manufacturing", label: "Manufacturing" },
          { id: "agriculture", label: "Agriculture" },
          { id: "logistics", label: "Logistics" }
        ],
        [
          {
            id: "fl1",
            text: "A robot arm repeats welds on a car production line while maintenance staff handle faults",
            correctCategoryId: "manufacturing"
          },
          {
            id: "fl2",
            text: "A drone photographs a wheat field so the farmer can spot diseased patches",
            correctCategoryId: "agriculture"
          },
          {
            id: "fl3",
            text: "Parcel scans update a tracking page so the customer can see the latest point in the journey",
            correctCategoryId: "logistics"
          },
          {
            id: "fl4",
            text: "Three-dimensional printing builds a prototype bracket so engineers can check the shape",
            correctCategoryId: "manufacturing"
          },
          {
            id: "fl5",
            text: "Soil sensors report moisture so the farm can water the areas that need it",
            correctCategoryId: "agriculture"
          },
          {
            id: "fl6",
            text: "Radio frequency identification tags on pallets show which warehouse aisle a shipment is in",
            correctCategoryId: "logistics"
          }
        ],
        {
          correct:
            "Well sorted. Welds and prototypes are manufacturing. Field photos and soil moisture are agriculture. Parcel scans and pallet locations are logistics.",
          incorrect:
            "Not quite. Car welds and prototype parts belong to manufacturing. Crop photos and soil sensors belong to agriculture. Tracking pages and warehouse pallets belong to logistics."
        }
      ),
      short(
        "week-16-industry-sort-q2",
        "Choose either a farm or a logistics firm. Name one emerging technology it could use, describe the practical use, and give the need that use responds to.",
        "Pick one sector only. Include the technology, what people do with it, and the need. If you choose drones in logistics, do not claim they have replaced van drivers. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-games-cloud",
    "Cloud collaboration in games and media",
    "Explain cloud collaboration and online delivery for games studios and digital media teams.",
    "Teaching",
    6,
    [
      "Games studios and digital media teams often work across rooms or cities. Cloud collaboration means the project files and tools are available online, so a designer and a programmer can open the current version instead of emailing copies that go out of date. A video team can do the same with edits, comments and shared assets. The cloud stores and shares the work. It does not decide the creative direction.",
      "Cloud services also support the audience after release. A studio can distribute a game online and send updates. Players can join the same online session. A media company can publish an episode without posting a disc. People still make, review and approve the content. Online delivery changes how the file reaches the audience. It does not remove the team that creates it.",
      {
        title: "Shared files are not shared judgement",
        text: "Say who can open the work, and what they still decide. 'They opened the same build' is a use. 'The cloud invented the game' is not."
      }
    ],
    [
      mc(
        "week-16-games-cloud",
        1,
        "What is a practical use of cloud collaboration in a games studio?",
        "A designer and a programmer in different places open the same current project files instead of emailing outdated copies",
        [
          "The cloud writes the story, the art and the code, and the studio employs no creative staff",
          "Cloud collaboration means the only allowed copies are paper printouts posted between offices",
          "The cloud is a headset worn by the player during a match"
        ],
        2,
        "Correct. The use is shared, current project files for people working in different places.",
        "Not quite. The cloud does not replace the creative team, it is not a paper-only rule, and it is not the player's headset."
      ),
      mc(
        "week-16-games-cloud",
        2,
        "How can cloud services support players after a game is released?",
        "Online services can deliver the game and later updates, and can let people play together, while the studio still creates the content",
        [
          "Uploading the game deletes every copy, so players can never receive it",
          "Players use the game's cloud service to water crops on a farm",
          "A cloud update means nobody needs to test or approve the game before players receive it"
        ],
        0,
        "Correct. Digital delivery, updates and shared play are real uses. The studio still creates and checks the content.",
        "Not quite. Upload is how players receive the game, not how it is deleted. Crop watering is a different sector. Updates do not remove testing."
      )
    ]
  ),

  build(
    "week-16-creative-tools",
    "Artificial intelligence tools and creative work",
    "Explain AI-assisted tools in games and media without claiming they replace creative staff.",
    "Teaching",
    8,
    [
      "An artificial intelligence (AI) tool in a studio might suggest a line of code, a rough texture, or a first draft of subtitles. That can make an early version faster to produce. An artist, writer or developer then reviews the suggestion, keeps what helps, and changes or rejects the rest. The practical use is assisted drafting and variation, with a person making the creative decision.",
      "It is not accurate to say the tool replaces the creative team. Quality, meaning, style and what the audience should experience are human judgements. A tool can also repeat biased or dull patterns from its training data, which is another reason a person checks the result. Describe the help the tool gives. Do not claim it has taken the jobs of the artists, writers or designers.",
      {
        title: "Draft, then decide",
        text: "The tool proposes. The creative decides. 'Replaces the artists' is a claim this use does not support."
      }
    ],
    [
      mc(
        "week-16-creative-tools",
        1,
        "Which is a careful description of an artificial intelligence tool in a games studio?",
        "The tool may suggest rough images or code, and an artist or developer reviews what to keep, change or reject",
        [
          "The tool replaces the artists, writers and designers, so the studio no longer needs a creative team",
          "The tool is useful only if nobody is allowed to check or edit its output",
          "The tool is a van used to deliver parcels from the studio reception"
        ],
        1,
        "Correct. Suggestion plus human review is a careful account of the use. The tool does not replace the artists, writers or designers.",
        "Not quite. Replacement and 'no checking' overclaim what the tool does. Parcel delivery is a different sector."
      ),
      mc(
        "week-16-creative-tools",
        2,
        "Why is the claim 'this tool replaces the creative team' unsupported?",
        "Judgement about quality, meaning and the audience still sits with people, even when a tool speeds up early drafts",
        [
          "Software is never able to suggest a draft of an image, a subtitle or a line of code",
          "Studios are required to publish every tool suggestion exactly as it first appears",
          "Installing any creative software proves that the human team has already been replaced"
        ],
        3,
        "Correct. Faster drafts do not move creative judgement out of the team. The tool does not replace the artists, writers or designers.",
        "Not quite. Tools can suggest drafts. Studios are not required to publish them unchanged. Installation alone is not evidence that people have been replaced."
      ),
      short(
        "week-16-creative-tools-q3",
        "A studio uses an artificial intelligence tool to suggest character sketches. Explain a sensible way for artists to use the tool, and why it is inaccurate to say the tool replaces the artists.",
        "Include review, editing or rejection by artists, and the creative judgement the tool does not take over. Do not write that the tool replaces the creative team. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-distribution-testing",
    "Headsets, testing and digital distribution",
    "Explain virtual reality, augmented reality, automated testing and digital distribution in games and media.",
    "Teaching",
    8,
    [
      "Virtual reality (VR) places a player or a reviewer inside a computer-made world, usually through a headset. Augmented reality (AR) adds digital objects to a view of the real world, for example a character on a table or a preview graphic on a real street for a client. Studios also use these tools internally, to walk through a scene before it is final. The headset or the camera view is the technology. Entertainment, training or a client preview is the use, and those uses are not the same.",
      "Automated testing means software repeats checks, such as whether a saved game still loads after a code change. It catches breaks quickly. Human testers are still needed to judge whether the game is clear, fair and enjoyable. Digital distribution means selling or delivering the game or media file online, often with later updates. Some people still buy a physical copy. Online distribution changes access and patching. It does not remove the need to design, make and test the work.",
      {
        title: "Checks and judgement do different jobs",
        text: "An automated check can ask 'does this still load?'. A person still asks 'is this fair, clear and worth playing or watching?'."
      }
    ],
    [
      mc(
        "week-16-distribution-testing",
        1,
        "Which pair correctly matches virtual reality and augmented reality in digital media?",
        "Virtual reality places the user in a computer-made world through a headset; augmented reality adds digital objects onto a view of the real world",
        [
          "Virtual reality is a clothing stock tag, and augmented reality is a bank payment",
          "Both terms mean a paper poster with no digital layer at all",
          "Augmented reality always blocks out the real world, and virtual reality never uses a headset"
        ],
        0,
        "Correct. VR immerses the user in a computer-made world. AR adds a digital layer to a view of the real surroundings.",
        "Not quite. These are not stock or payment tools, they are not plain paper, and the headset and real-world descriptions have been swapped."
      ),
      mc(
        "week-16-distribution-testing",
        2,
        "What is automated testing useful for in games development?",
        "Software repeats checks, such as whether a saved game still loads, so people can spend more time judging play, clarity and fairness",
        [
          "The automated checks decide the emotional success of the story with no human play at all",
          "Automated testing means the game is never run, even by the test software",
          "Automated tests are used to diagnose a patient in a clinic"
        ],
        2,
        "Correct. Repeated functional checks free people to spend effort on human judgement. They do not replace that judgement.",
        "Not quite. Emotional success still needs people. The tests do run the checks. A clinic diagnosis is a different sector."
      ),
      short(
        "week-16-distribution-testing-q3",
        "Explain one use of automated testing in a games studio and one use of digital distribution for players. For each, say what people still have to do themselves.",
        "Cover both uses. For testing, separate a repeated software check from human judgement of play. For distribution, separate online delivery or updates from the work of making the game. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-games-media-sort",
    "Sorting real uses and unsupported claims",
    "Classify studio statements as a real assisted use or an unsupported replacement claim.",
    "Classification",
    6,
    [
      "Games and media writing goes wrong when a real use is inflated into a replacement claim. 'Artists try texture ideas with a tool, then edit the one they choose' describes a use. 'The tool has replaced every artist' is an unsupported claim. The same split applies to testing, cloud files and digital distribution.",
      "Sort the sentence you are given. A helpful use names what the tool does and leaves a human job in place. An unsupported claim says people are no longer needed for creative, testing or design work. Speed and convenience are not the same as replacing the team.",
      {
        title: "Keep the human job visible",
        text: "If the sentence deletes the artist, the tester or the designer, it is an unsupported claim. If a person still reviews, plays or decides, it can be a real use."
      }
    ],
    [
      classify(
        "week-16-games-media-sort-q1",
        "Sort each statement as a helpful use or an unsupported claim.",
        [
          { id: "use", label: "Helpful use" },
          { id: "claim", label: "Unsupported claim" }
        ],
        [
          {
            id: "gm1",
            text: "Artists use an artificial intelligence tool to try texture ideas, then edit the version they choose",
            correctCategoryId: "use"
          },
          {
            id: "gm2",
            text: "The artificial intelligence tool has replaced every artist, so the studio no longer employs any",
            correctCategoryId: "claim"
          },
          {
            id: "gm3",
            text: "Overnight automated tests check that saved games still load after a code change",
            correctCategoryId: "use"
          },
          {
            id: "gm4",
            text: "Automated testing means no person needs to play the game before it is released",
            correctCategoryId: "claim"
          },
          {
            id: "gm5",
            text: "Cloud files let a designer in Leeds and a programmer in Glasgow open the current build",
            correctCategoryId: "use"
          },
          {
            id: "gm6",
            text: "Digital distribution means nobody needs to design, make or test the game any more",
            correctCategoryId: "claim"
          }
        ],
        {
          correct:
            "Well sorted. Trying ideas, load checks and shared files are uses. Claims that artists, players or the whole production team are no longer needed are unsupported.",
          incorrect:
            "Not quite. Reviewing textures, checking saves and opening a shared build are helpful uses. Saying artists, human playtesters or the whole team are unnecessary is an unsupported claim."
        }
      ),
      mc(
        "week-16-games-media-sort",
        2,
        "A studio runs automated tests overnight and still employs human playtesters. Why can both be needed?",
        "Automated checks catch broken features quickly, while people judge whether the game is clear, fair and enjoyable",
        [
          "Human testers are useful only when the studio refuses to use any computers",
          "Automated tests already prove that every player will feel the same emotion",
          "Playtesting replaces the need to check whether the game still loads a save"
        ],
        1,
        "Correct. The two checks answer different questions: 'does this function still work?' and 'is this a good experience?'.",
        "Not quite. Studios use computers and people together. Automated tests do not settle emotion, and playtesting does not make load checks pointless."
      )
    ]
  ),

  build(
    "week-16-same-tech",
    "The same technology in different sectors",
    "Compare one technology used for different practical needs in different sectors.",
    "Teaching",
    7,
    [
      "The same technology can be used in more than one sector without the use being the same. Virtual reality (VR) might let nurses practise in a simulated ward, let history students explore a reconstructed site, or be the product a games studio sells to players. The headset family is similar. The people, the job and the reason change.",
      "Radio frequency identification (RFID) is another example. A shop may tag clothes to see what is still on the rail. A warehouse may tag pallets to see which aisle a shipment is in. Both uses identify an item. The sector need is different: retail availability versus moving freight accurately. A comparison should say what is shared and what changes.",
      {
        title: "Shared tool, different job",
        text: "Write one sentence for each sector. Start each with the practical use, then add the need. Do not stop at 'both sectors use VR'."
      }
    ],
    [
      mc(
        "week-16-same-tech",
        1,
        "Virtual reality is used for nurse training and for a history lesson. What is the best comparison?",
        "The technology family is similar, but the sector use and the need are different: safer clinical practice versus learning about the past",
        [
          "The uses are identical because both activities involve a headset",
          "Virtual reality can be used in hospitals only, so a history lesson is not a real use",
          "The needs differ only when the two headsets are painted different colours"
        ],
        3,
        "Correct. Same technology family, different use and different need. A headset in both places does not make the jobs identical.",
        "Not quite. Sharing a headset type is not the whole comparison. History lessons can use VR, and colour does not define the need."
      ),
      short(
        "week-16-same-tech-q2",
        "Virtual reality is used in a hospital training room and in a games studio. Explain one practical use in each place. Then say what is similar about the technology and what is different about the need.",
        "Give a hospital use and a games use. Say what the technology has in common, then contrast the need, such as safe clinical practice versus player entertainment. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-16-same-problem",
    "Different technologies for the same problem",
    "Compare different technologies that can respond to one sector problem.",
    "Teaching",
    6,
    [
      "Sometimes the problem stays still and the technology changes. A warehouse that needs to know where pallets are might use barcode scans, radio frequency identification (RFID) tags, or cameras with software that counts what it sees. The problem is location and stock accuracy. The tools differ in speed, cost and how the building is laid out. A good explanation names the problem first, then compares the uses.",
      "The same idea helps when people must practise a risky task more safely. A hospital might use a virtual reality (VR) ward. A factory might use a fenced robot cell with safety stops so a new operator can rehearse a movement. The problem is safe practice. The technology fits the setting. Do not force every sector to buy the same product, and do not treat two different tools as if they were one technology with two names.",
      {
        title: "Problem, then options",
        text: "Start with the need. Then name at least two technologies and one reason a sector might choose one of them."
      }
    ],
    [
      mc(
        "week-16-same-problem",
        1,
        "A warehouse needs to know where pallets are. Which statement compares technologies against that one problem?",
        "Barcode scans, radio frequency identification tags and camera counts are different tools that can all help locate stock",
        [
          "Only a medical wearable can tell a warehouse where a pallet is stored",
          "The location problem turns into nurse training if the warehouse buys a headset",
          "A barcode, a radio tag and a camera count are one technology under three names"
        ],
        0,
        "Correct. These are different technologies aimed at the same stock-location problem.",
        "Not quite. A wearable is the wrong sector tool here. Buying a headset does not rewrite the warehouse problem. The three tools are not the same technology."
      ),
      mc(
        "week-16-same-problem",
        2,
        "Why might two sectors choose different technologies for a similar problem, such as practising a risky task safely?",
        "The setting changes the practical choice: a hospital might use a virtual reality ward, while a factory might use a fenced robot cell with safety stops",
        [
          "Similar problems must always be solved with the identical product in every sector",
          "People can practise a risky task safely only by filling in a paper form",
          "A factory robot cell is a way of taking a contactless card payment"
        ],
        2,
        "Correct. The shared problem is safe practice. The sector setting leads to a different practical technology.",
        "Not quite. Sectors can choose different tools. Paper alone is not the only safe practice method. A robot cell is not a payment method."
      )
    ]
  ),

  build(
    "week-16-compare-sort",
    "Sorting comparisons",
    "Classify comparisons as the same technology in different sectors, or different technologies for the same problem.",
    "Classification",
    6,
    [
      "There are two comparison shapes. 'Same technology, different sectors' means one technology family appears in more than one place, and you explain the different use and need. 'Different technologies, same problem' means several tools could respond to one need, and you explain why a sector might choose among them.",
      "A drone over a field and a drone inspecting a warehouse roof is the first shape. Barcodes, radio tags and cameras used to find stock is the second shape. If you only say 'both are digital', you have not yet made either comparison.",
      {
        title: "What is held steady?",
        text: "If the technology stays the same and the sector changes, use the first label. If the problem stays the same and the technology changes, use the second."
      }
    ],
    [
      classify(
        "week-16-compare-sort-q1",
        "Sort each comparison as the same technology in different sectors, or different technologies for the same problem.",
        [
          { id: "same-tech", label: "Same technology, different sectors" },
          { id: "same-problem", label: "Different technologies, same problem" }
        ],
        [
          {
            id: "cp1",
            text: "Virtual reality for nurse training and virtual reality for a history lesson",
            correctCategoryId: "same-tech"
          },
          {
            id: "cp2",
            text: "Radio frequency identification on shop clothes and on warehouse pallets",
            correctCategoryId: "same-tech"
          },
          {
            id: "cp3",
            text: "A drone surveying a field and a drone inspecting a warehouse roof",
            correctCategoryId: "same-tech"
          },
          {
            id: "cp4",
            text: "Barcode scans, radio frequency identification and camera counts all used to find out where stock is",
            correctCategoryId: "same-problem"
          },
          {
            id: "cp5",
            text: "A virtual reality ward and a fenced robot practice cell both used so people can practise a risky task more safely",
            correctCategoryId: "same-problem"
          },
          {
            id: "cp6",
            text: "Soil moisture sensors and drone photographs both used to see which parts of a field need attention",
            correctCategoryId: "same-problem"
          }
        ],
        {
          correct:
            "Well sorted. VR, RFID and drones each stay as one technology across sectors. Stock-finding, safe practice and field attention each keep one problem and change the tool.",
          incorrect:
            "Not quite. If one technology crosses sectors, choose the first label. If several tools answer one problem, such as finding stock, practising safely or checking a field, choose the second."
        }
      ),
      mc(
        "week-16-compare-sort",
        2,
        "What should you show when you say two uses are the same technology in different sectors?",
        "Show that the technology is shared, then explain the different practical use and the different need in each sector",
        [
          "Show only that both sectors have a budget for equipment this year",
          "Treat any two technologies as the same if they are both digital",
          "Compare the sector names and leave out what anyone does with the technology"
        ],
        1,
        "Correct. The comparison needs the shared technology and the different use and need. A shared budget or the word digital is not enough.",
        "Not quite. Budgets, the word digital, and sector names alone do not explain the uses."
      )
    ]
  ),

  build(
    "week-16-compare-practice",
    "Choose a technology for a warehouse problem",
    "Apply a same-problem comparison to lost pallets in a warehouse.",
    "Application",
    8,
    [
      "Canal Gate Logistics loses time when staff cannot find pallets in a large warehouse. Clipboard counts are slow, and a missed pallet can delay a vehicle. The problem is knowing where stock is, quickly and with fewer mistakes. Barcode scans, radio frequency identification (RFID) and camera counts could all be discussed. They are not the same tool.",
      "A reason for RFID might be that readers can identify many tagged pallets faster than a manual clipboard round. A reason against jumping straight to cameras might be lighting, cost or the need to check accuracy. The choice should follow the warehouse problem. It should not be justified with a use from a hospital, a farm or a games studio unless that use really answers the pallet question.",
      {
        title: "Match the reason to the warehouse",
        text: "Faster, more reliable location checks are relevant. Teaching history, diagnosing patients or entertaining players are not reasons to tag a pallet."
      }
    ],
    [
      mc(
        "week-16-compare-practice",
        1,
        "Canal Gate Logistics wants fewer lost pallets in a large warehouse. Which reason best supports radio frequency identification rather than only manual clipboard counts?",
        "Readers can identify many tagged pallets more quickly, which responds to the need for faster and more reliable location checks",
        [
          "Radio tags are chosen because they teach history students about a reconstructed Roman fort",
          "Manual clipboard counts are always faster than a reader and never miss a pallet",
          "The tags are chosen because they replace delivery drivers out on the road"
        ],
        3,
        "Correct. The reason matches the warehouse problem: find pallets faster and with fewer misses than a clipboard round.",
        "Not quite. A history lesson does not find pallets. Clipboards are the slower method in this scenario. Tags in the building do not replace drivers on the road."
      ),
      short(
        "week-16-compare-practice-q2",
        "A warehouse wants to know where pallets are. Describe two different technologies it could use for that problem, and give one reason for choosing one of them.",
        "Name the shared problem, two different technologies, and one reason linked to speed, accuracy, cost or the building. Do not claim the two tools are the same technology. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  activity(
    "week-16-reflection",
    "Two technologies in a sector you choose",
    "Explain two emerging technologies in a sector you choose, including use, need, reason, example and source.",
    "Reflection",
    [
      heading("week-16-reflection-h", "Two technologies in a sector you choose"),
      para(
        "week-16-reflection-p1",
        "This is formative practice. It is not a finished investigation to hand in, and there is no completed example for you to copy. Choose a sector you can explain. It might be healthcare, education, retail, financial services, manufacturing, agriculture, logistics, games, digital media, or another sector you know."
      ),
      para(
        "week-16-reflection-p2",
        "Choose two emerging technologies used in that sector. For each one, explain what it is, how it is used, the need it responds to, why that use matters, a realistic example, and a source you would check. Link the use to the need. Do not stop at naming the technologies, and do not claim that artificial intelligence independently replaces clinicians or creative teams."
      ),
      callout(
        "week-16-reflection-c1",
        "Build each explanation in the same order",
        "For each technology write six parts: what it is; how it is used in the sector; the need it responds to; why that use matters for the organisation, its staff or its customers; a realistic example of an organisation, service or product; and a source you would check, such as an official sector website, a reputable news report or an industry body. Name the source. Do not invent a quotation. The starters below are empty prompts, not a finished answer."
      ),
      reflection(
        "week-16-reflection-q",
        "Choose a sector and two emerging technologies used in it. For each technology explain what it is, how it is used, the need it responds to, why that use matters, a realistic example, and one source you would check. Use your own words.",
        700,
        "Replace every prompt with your own sector and your own examples. The sector I chose is... I chose it because... My first technology is... What it is: ... How it is used: ... The need is: ... Why this matters: ... Example: ... Source I would check: ... My second technology is... What it is: ... How it is used: ... The need is: ... Why this matters: ... Example: ... Source I would check: ... Write at least 700 characters. Paste is disabled."
      )
    ],
    20
  )
];

const activityIds = week16Activities.map((item) => item.id);

if (activityIds.length !== 25 || new Set(activityIds).size !== 25) {
  console.error(`Expected 25 unique week-16 activities, found ${activityIds.length}.`);
  process.exit(1);
}
if (!activityIds.every((id) => id.startsWith("week-16-"))) {
  console.error("All week-16 activity IDs must start with week-16-.");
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

const studentText = learnerStrings(week16Activities).join("\n");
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
for (const act of week16Activities) {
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
    if (b.type === "classification") {
      const categories = new Set((b.content.categories || []).map((category) => category.id));
      for (const item of b.content.items || []) {
        if (!categories.has(item.correctCategoryId)) {
          console.error(`${b.id} item ${item.id} has an unknown category`);
          process.exit(1);
        }
      }
    }
  }
}
if (new Set(blockIds).size !== blockIds.length) {
  console.error("Duplicate block ids in week 16.");
  process.exit(1);
}
for (const letter of ["a", "b", "c", "d"]) {
  if (!positions.includes(letter)) {
    console.error(`Correct answers never use option ${letter}.`);
    process.exit(1);
  }
}

const requiredIdeas = [
  [/only names the technology/i, "name is not a use"],
  [/practical use/i, "practical use"],
  [/does not independently replace clinicians/i, "clinicians are not replaced"],
  [/radio frequency identification/i, "RFID expanded"],
  [/near-field communication/i, "NFC expanded"],
  [/predictive maintenance/i, "predictive maintenance"],
  [/Internet of Things/i, "IoT expanded"],
  [/does not replace the artists/i, "artists are not replaced"],
  [/virtual reality \(VR\)/i, "VR expanded"],
  [/augmented reality \(AR\)/i, "AR expanded"],
  [/artificial intelligence \(AI\)/i, "AI expanded"],
  [/same technology/i, "same technology comparison"],
  [/different technologies/i, "different technologies comparison"],
  [/What it is/i, "reflection what"],
  [/How it is used/i, "reflection how"],
  [/The need is/i, "reflection need"],
  [/Why this matters/i, "reflection why"],
  [/Source I would check/i, "reflection source"]
];
for (const [pattern, label] of requiredIdeas) {
  if (!pattern.test(studentText)) {
    console.error(`Missing required sector-use idea: ${label}`);
    process.exit(1);
  }
}

const activitiesPath = path.join(ROOT, "activities.json");
const existing = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const preservedIds = existing.filter((item) => !String(item.id || "").startsWith("week-16-")).map((item) => item.id);
const withoutWeek16 = existing.filter((item) => !String(item.id || "").startsWith("week-16-"));
if (preservedIds.length !== withoutWeek16.length) {
  console.error("Refusing to rewrite existing activities.");
  process.exit(1);
}
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek16, ...week16Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-16-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-16-session",
    "0.1.0",
    {
      title: "Week 16 session",
      kind: "session",
      summary:
        "One 1.5-hour session on emerging technology uses within a sector, including healthcare, education, retail, financial services, manufacturing, agriculture, logistics, games development and digital media.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-16", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-16");
weeks.push(
  envelope(
    "lp.content.week",
    "week-16",
    "0.1.0",
    {
      teachingWeek: 16,
      title: "Emerging Technology Uses Within a Sector",
      status: "planned",
      professionalPractice: "Explain emerging technology uses within a sector",
      route: "week-16/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-16-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-16")) curriculum.relationships.weeks.push("week-16");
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
for (const act of week16Activities) {
  for (const b of act.blocks) {
    if (["single-choice", "classification", "short-response", "reflection"].includes(b.type)) {
      typeCounts[b.type] = (typeCounts[b.type] || 0) + 1;
      questionBlocks += 1;
      if (b.type === "classification") classificationItems += (b.content.items || []).length;
    }
  }
}
if ((typeCounts["short-response"] || 0) < 8) {
  console.error("Week 16 should include more short-response work than a single-choice-led week.");
  process.exit(1);
}
if ((typeCounts.reflection || 0) !== 1) {
  console.error("Week 16 should include exactly one reflection.");
  process.exit(1);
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
