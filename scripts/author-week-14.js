#!/usr/bin/env node
"use strict";

/**
 * Author Week 14: Legal and ethical issues of emerging technologies.
 * Internal mapping: learning outcome LO2, assessment criterion AC2.2
 * (legal and ethical issues linked to use of emerging technologies).
 * Criterion codes stay in this comment and are not written into learner-facing copy.
 *
 * Regenerates week-14 activities, session, week row and package.json.
 * Only week-14-* activities and the week-14 session/week rows are replaced.
 * All other weeks (including week-13-* if present) are preserved unchanged.
 *
 * Week 13 covers risks such as disruption, data loss, privacy and security.
 * This week focuses on legal and ethical issues: data protection, copyright,
 * patents, tracking, monitoring, consent and responsible business use.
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

const week14Activities = [
  build(
    "week-14-starter",
    "Why legal and ethical issues matter",
    "Introduce legal and ethical issues that arise when businesses use emerging technologies.",
    "Starter",
    4,
    [
      "Emerging technologies can help a business move faster, know more about customers or automate decisions. The same tools can also collect personal information, copy other people's work or watch how employees behave. When that happens, the business has to ask what the law allows and what is fair.",
      "Legal issues are about rules that can be enforced, such as the UK General Data Protection Regulation (UK GDPR), the Data Protection Act 2018, copyright and patents. Ethical issues are about whether a choice is fair, honest and respectful, even when no court has ruled on it yet. Many workplace decisions involve both.",
      {
        title: "Law and fairness side by side",
        text: "A practice can be lawful and still feel unfair to customers or staff. A practice can also look kind but still break a legal rule. Strong answers name which type of issue you are dealing with, then say why it matters for the business."
      }
    ],
    [
      mc(
        "week-14-starter",
        1,
        "Why must a business think about more than speed and cost when it adopts emerging technology?",
        "The technology can also create legal duties and ethical concerns for customers, employees and the organisation",
        [
          "Hardware shelf capacity is the only question that ever matters",
          "Fairness and the law never apply once a tool looks modern",
          "Purchase price alone settles every question about fairness and the law"
        ],
        1,
        "Correct. Benefits and costs matter, but organisations must also consider legal rules and fair treatment when they use emerging tools.",
        "Not quite. Shelf counts, fashion and purchase price alone do not settle legal and ethical questions about how technology is used."
      ),
      mc(
        "week-14-starter",
        2,
        "A shop uses an artificial intelligence (AI) tool that scores job applicants. The tool is cheap and lawful to buy, but candidates cannot see why they were rejected. Which statement is strongest?",
        "The shop still needs to consider fairness and transparency, because a legal purchase does not remove ethical concerns",
        [
          "If the tool is cheap, fairness no longer matters",
          "UK businesses can ignore ethics once any software is installed",
          "Only United States privacy law applies to a UK shop"
        ],
        0,
        "Correct. Cost and a lawful purchase do not cancel fairness. UK organisations follow UK and UK-retained rules, not United States law by default.",
        "Not quite. Price does not remove ethical questions, and United States law is not the default rule for a UK shop."
      )
    ]
  ),

  build(
    "week-14-legal-meaning",
    "What 'legal' means in practice",
    "Explain legal duties as enforceable rules that organisations must follow when using technology.",
    "Teaching",
    4,
    [
      "A legal issue arises when a rule set by law applies to what the organisation does. In the United Kingdom that can include data protection law, copyright, patents, employment rules about monitoring, and sector rules such as those for health records. Breaking a legal rule can lead to enforcement action, fines, court claims or criminal offences in serious cases.",
      "Legal rules do not all work the same way. Some set conditions, such as needing a lawful basis before processing personal data. Others grant rights, such as copyright in an original creative work. Level 2 study does not turn you into a solicitor, but it does expect you to recognise when a technology decision sits inside a legal framework and to avoid treating foreign law as if it automatically applies in the UK.",
      {
        title: "UK rules for UK organisations",
        text: "A UK business should start from UK law and guidance, including the Information Commissioner's Office (ICO) for data protection and the UK Intellectual Property Office for intellectual property. United States statutes are not the default rulebook for a UK organisation."
      }
    ],
    [
      mc(
        "week-14-legal-meaning",
        1,
        "Which example is primarily a legal issue?",
        "A clinic processes patient contact details without identifying a lawful basis under UK data protection law",
        [
          "A manager wonders whether a joke in the staff newsletter feels kind",
          "A designer prefers blue icons to green icons on a menu",
          "A courier chooses a lunch break that feels fair to the team"
        ],
        2,
        "Correct. Lawful basis for processing personal data is a legal requirement under UK data protection law.",
        "Not quite. Taste, tone and lunch breaks may raise ethical or workplace questions, but the clinic example sits clearly inside data protection law."
      ),
      mc(
        "week-14-legal-meaning",
        2,
        "Why is it unsafe for a UK retailer to treat a United States privacy statute as its main rulebook?",
        "UK organisations are governed by UK law and UK regulators; foreign statutes do not automatically replace that framework",
        [
          "United States law always overrides UK data protection rules for every UK shop",
          "UK shops never process personal data, so no privacy law applies",
          "Any foreign statute becomes UK law as soon as a website uses English"
        ],
        0,
        "Correct. A UK retailer must meet UK legal duties. Overseas rules may matter for overseas customers, but they do not replace UK law as the starting point.",
        "Not quite. Using English on a website does not import foreign statutes, and UK shops do process personal data under UK rules."
      )
    ]
  ),

  build(
    "week-14-ethical-meaning",
    "What 'ethical' means in practice",
    "Explain ethical issues as questions of fairness, honesty and respect that go beyond the minimum legal rule.",
    "Teaching",
    4,
    [
      "An ethical issue asks whether a choice is fair, honest, transparent and respectful of people, even when the law does not ban it outright. Emerging technologies often create grey areas: an algorithm may be legal to run, yet still treat some customers worse; a tracking app may be allowed with notice, yet still feel intrusive; copied artwork may sit in a legal dispute while also feeling dishonest.",
      "Ethics is not the opposite of law. Many ethical expectations later become legal duties, and many legal duties exist because society decided the behaviour was unfair. In business answers, name the people affected, say what feels unfair or risky, and say what a responsible organisation might do, such as explain the process, offer a human review or collect less data.",
      {
        title: "Lawful is not always enough",
        text: "Ask: who is affected, what could go wrong for them, and would we be comfortable explaining this choice openly? Those questions help you spot ethical issues next to legal ones."
      }
    ],
    [
      mc(
        "week-14-ethical-meaning",
        1,
        "Which situation is best described as mainly an ethical concern rather than a clear legal breach?",
        "A games studio uses a lawful analytics tool, but never tells players that matchmaking may favour paying customers",
        [
          "A clinic emails medical results to the wrong patient without safeguards",
          "A shop sells pirated films as its own products",
          "A courier ignores a court order to stop using stolen trade secrets"
        ],
        1,
        "Correct. Hidden favouritism can be unfair even when the analytics tool itself is lawfully obtained. The other options point to clearer legal failures.",
        "Not quite. Wrong medical disclosure, piracy and ignoring a court order are legal problems. The games example centres on fairness and transparency."
      ),
      mc(
        "week-14-ethical-meaning",
        2,
        "Why should a business still ask ethical questions after checking that a technology is legal to buy?",
        "A lawful product can still be used in ways that are unfair, opaque or harmful to customers or employees",
        [
          "Ethics only apply to hobbies, never to workplaces",
          "If a product is legal to buy, every later use is automatically fair",
          "Ethical questions cancel UK data protection law"
        ],
        3,
        "Correct. Legality of purchase does not settle how the product is used. Fairness and transparency still matter.",
        "Not quite. Ethics apply at work, and they sit alongside the law rather than replacing or cancelling it."
      )
    ]
  ),

  build(
    "week-14-legal-ethical-both",
    "Sorting legal, ethical and both",
    "Classify workplace technology situations as legal, ethical or both.",
    "Classification",
    5,
    [
      "Some situations are mainly legal: a statute or regulation sets a duty. Some are mainly ethical: the fairness or honesty of the choice is the issue. Many are both, because the same act can break a rule and also treat people unfairly.",
      "When you classify, ask two questions. Is there a clear legal framework, such as data protection, copyright or monitoring rules? Is there also a fairness, honesty or respect problem even if the legal point is uncertain? If both answers are yes, choose both.",
      {
        title: "Use the labels carefully",
        text: "Legal means a law or enforceable rule is in play. Ethical means fairness, honesty or respect is in play. Both means the situation raises each kind of concern."
      }
    ],
    [
      classify(
        "week-14-legal-ethical-both-q1",
        "Sort each situation into legal, ethical or both.",
        [
          { id: "legal", label: "Legal" },
          { id: "ethical", label: "Ethical" },
          { id: "both", label: "Both" }
        ],
        [
          {
            id: "le1",
            text: "A warehouse processes staff clock-in data with no lawful basis identified",
            correctCategoryId: "legal"
          },
          {
            id: "le2",
            text: "A manager uses a lawful camera feed to mock an employee in a team chat",
            correctCategoryId: "ethical"
          },
          {
            id: "le3",
            text: "A shop copies a rival's game art without permission and also hides the source from players",
            correctCategoryId: "both"
          },
          {
            id: "le4",
            text: "An AI hiring tool is used lawfully but never explains decisions to rejected applicants",
            correctCategoryId: "ethical"
          },
          {
            id: "le5",
            text: "A clinic discloses health data to the wrong relative without a legal basis",
            correctCategoryId: "legal"
          },
          {
            id: "le6",
            text: "A courier tracks drivers continuously without a clear need and without telling them",
            correctCategoryId: "both"
          }
        ],
        {
          correct:
            "Well sorted. Missing lawful bases and unlawful disclosure are legal. Hidden unfairness or mockery can be ethical. Copying without permission and opaque tracking often raise both legal and ethical concerns.",
          incorrect:
            "Not quite. Ask whether a legal rule is clearly in play, whether fairness or honesty is the main issue, or whether both apply. Unlawful processing is legal; unfair but otherwise vague use can be ethical; copying and secret tracking often sit in both."
        }
      ),
      mc(
        "week-14-legal-ethical-both",
        2,
        "Why can one technology decision be both a legal and an ethical issue?",
        "The same act can break an enforceable rule and also treat people unfairly or without respect",
        [
          "Legal and ethical always mean identical things, so every issue must be labelled twice",
          "Ethics cancel the law, so both labels are only a classroom trick",
          "A decision is both only when the technology was bought from overseas"
        ],
        0,
        "Correct. Law and fairness can both be engaged by one choice, such as secret monitoring or copying protected work.",
        "Not quite. The labels are different ideas that can overlap. Overseas purchase alone does not decide the category."
      )
    ]
  ),

  build(
    "week-14-data-protection-basics",
    "UK data protection basics",
    "Introduce UK GDPR and the Data Protection Act 2018 at Level 2 depth.",
    "Teaching",
    5,
    [
      "In the United Kingdom, organisations that process personal data must follow the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018. Personal data means information that identifies a living person, or that can be used with other information to identify them. Processing includes collecting, storing, using, sharing or deleting that information.",
      "The Information Commissioner's Office (ICO) is the UK regulator for data protection. It publishes guidance and can take enforcement action. Level 2 answers should name the UK framework and avoid treating United States privacy statutes as if they were the UK rulebook.",
      {
        title: "Personal data is wider than a name",
        text: "An email address, a delivery location linked to a customer account, a wearable heart-rate log tied to a user profile, or a staff ID badge number can all be personal data when they identify someone."
      }
    ],
    [
      mc(
        "week-14-data-protection-basics",
        1,
        "Which statement best describes UK data protection for a UK business?",
        "The business must follow the UK GDPR and the Data Protection Act 2018 when it processes personal data",
        [
          "Only United States federal privacy statutes apply to every UK shop",
          "Personal data rules stop applying once information is stored in the cloud",
          "A business can ignore data protection if the software was free to download"
        ],
        2,
        "Correct. UK organisations process personal data under the UK GDPR and the Data Protection Act 2018.",
        "Not quite. Cloud storage and free software do not remove UK duties, and United States law is not the default UK framework."
      ),
      mc(
        "week-14-data-protection-basics",
        2,
        "Which example is personal data?",
        "A fitness app store of heart-rate readings linked to a named user account",
        [
          "A printed map of UK motorways with no people identified",
          "The melting point of copper in a science table",
          "A public weather forecast for tomorrow in Leeds"
        ],
        0,
        "Correct. Heart-rate readings linked to a named account identify a living person, so they are personal data.",
        "Not quite. Maps, chemical facts and weather forecasts without identifying people are not personal data in this sense."
      )
    ]
  ),

  build(
    "week-14-lawful-basis",
    "Lawful bases for processing",
    "Explain that consent is one lawful basis among several, not the only one.",
    "Teaching",
    5,
    [
      "Before an organisation processes personal data, it needs a lawful basis under the UK GDPR. Consent is one lawful basis. It is not the only one. Other bases include a contract with the person, a legal obligation, vital interests, a public task, and legitimate interests where the balance of rights allows it.",
      "Choosing the wrong basis causes problems later. If a business relies on consent, that consent must be freely given, specific, informed and clear. A person must also be able to withdraw it. Clicking 'I have read the privacy notice' is not automatically valid consent. A privacy notice explains what happens to data; consent is a separate permission where consent is the basis used.",
      {
        title: "Consent is not the whole story",
        text: "A payroll system may rely on a contract or a legal obligation rather than consent. A shop fulfilment system may need customer details to deliver an order. Do not assume every process must use consent."
      }
    ],
    [
      mc(
        "week-14-lawful-basis",
        1,
        "Which statement about lawful bases is accurate?",
        "Consent is one lawful basis for processing personal data, but it is not the only basis available under UK GDPR",
        [
          "Consent is the only lawful basis a UK organisation may ever use",
          "No lawful basis is needed if the data is stored on a company laptop",
          "Legitimate interests always override every individual right with no balancing test"
        ],
        1,
        "Correct. UK GDPR provides several lawful bases. Consent is important, but it is not the only route.",
        "Not quite. Other bases exist, a laptop does not remove the need for a basis, and legitimate interests still require careful balancing."
      ),
      mc(
        "week-14-lawful-basis",
        2,
        "A customer ticks a box that only says they have read the privacy notice. Why is that not automatically valid consent?",
        "Reading a notice is not the same as giving clear, freely given permission to a specific processing purpose",
        [
          "Privacy notices are illegal in the United Kingdom",
          "Consent is never allowed for any online shop",
          "Any tick box is always valid consent for every future use of data"
        ],
        3,
        "Correct. A privacy notice informs people. Valid consent, where used, needs a clear opt-in to specific processing, not only an acknowledgement that a notice exists.",
        "Not quite. Notices are expected, and consent can be used online when it meets the standards. Acknowledgement alone is not enough."
      ),
      mc(
        "week-14-lawful-basis",
        3,
        "A UK employer runs payroll using bank details employees provided to be paid. Which idea fits best?",
        "The processing may rely on a basis such as contract or legal obligation rather than consent for every pay run",
        [
          "Payroll is only lawful if every employee re-consents by text before each payday",
          "Bank details stop being personal data once used for wages",
          "United States consent forms replace UK lawful-basis rules for UK staff"
        ],
        0,
        "Correct. Paying wages often relies on contract or legal obligation. Consent is not required for every ordinary pay run.",
        "Not quite. Bank details remain personal data, and UK employers follow UK lawful-basis rules rather than importing United States forms as a replacement."
      )
    ]
  ),

  build(
    "week-14-individual-rights",
    "Individual rights and limits",
    "Explain key individual rights, including that deletion is not an unrestricted demand for every record.",
    "Teaching",
    5,
    [
      "People have rights over their personal data. These can include the right to be informed, the right of access, the right to rectification, and rights around erasure, restriction, objection and automated decision-making in certain cases. Organisations must recognise these rights and respond within the rules.",
      "Rights are real, but they are not unlimited. There is no unrestricted right to demand deletion of all information in every situation. An organisation may need to keep some records for legal obligations, such as tax, employment or safety records, or because another lawful reason still applies. A Level 2 answer should mention both the right and the idea that limits can apply.",
      {
        title: "Ask what must be kept",
        text: "If someone asks for deletion, the organisation should consider the request carefully. It should not invent a reason to refuse, and it should not promise to wipe records it is legally required to keep."
      }
    ],
    [
      mc(
        "week-14-individual-rights",
        1,
        "Which statement about erasure is accurate at Level 2?",
        "People can request erasure in some situations, but there is no unrestricted right to demand deletion of all information in every case",
        [
          "Anyone can force a business to delete every record about them for any reason with no exceptions",
          "UK organisations never have to consider erasure requests",
          "Erasure rights only exist under United States law and never in the UK"
        ],
        2,
        "Correct. Erasure is an important right with conditions and exceptions. It is not an unlimited wipe-everything power.",
        "Not quite. Erasure matters in UK data protection, but legal obligations and other limits can mean some records are retained."
      ),
      mc(
        "week-14-individual-rights",
        2,
        "A former employee asks a company to delete payroll records from last year. The company still needs those records for tax law. What is the strongest response?",
        "Explain that some records may need to be kept to meet a legal obligation, while still considering which other data can be erased",
        [
          "Delete every file immediately because any request overrides tax law",
          "Ignore the request forever because employees have no data rights",
          "Transfer the records to a public website so deletion becomes unnecessary"
        ],
        0,
        "Correct. Legal obligations can justify keeping some records. The organisation should still handle the request properly for data it no longer needs.",
        "Not quite. Tax duties can require retention, but that is not a reason to ignore rights altogether or to publish the records."
      )
    ]
  ),

  build(
    "week-14-breaches-special",
    "Breaches and higher-risk data",
    "Explain that not every breach must be reported to the ICO, and that health data can receive extra protection.",
    "Teaching",
    5,
    [
      "A personal data breach is a security incident that leads to accidental or unlawful destruction, loss, alteration, or unauthorised disclosure of, or access to, personal data. Organisations must assess what happened. Not every breach must be reported to the Information Commissioner's Office (ICO). Reporting depends on the risk to people's rights and freedoms. Many incidents also require the organisation to tell the people affected when the risk is high.",
      "Some information is treated as higher risk. Health data and other special category data can receive additional protection under UK data protection law. That usually means stricter conditions before it is processed. A fitness wearable that stores medical-style readings linked to a person needs careful handling, not a casual marketing reuse.",
      {
        title: "Assess, then act",
        text: "Contain the incident, assess the risk, record what happened, and report or inform only when the rules require it. Saying 'every mistake goes straight to the ICO' is too blunt for Level 2 accuracy."
      }
    ],
    [
      mc(
        "week-14-breaches-special",
        1,
        "Which statement about personal data breaches is accurate?",
        "Organisations must assess the risk; not every breach has to be reported to the ICO",
        [
          "Every breach, however minor, must always be reported to the ICO within the hour",
          "Breaches never need any internal record if no newspaper writes about them",
          "Only United States companies assess breach risk; UK firms skip that step"
        ],
        1,
        "Correct. Risk assessment decides whether ICO notification is required. Not every incident meets that threshold.",
        "Not quite. UK organisations do assess risk, keep records where required, and report when the risk threshold is met."
      ),
      mc(
        "week-14-breaches-special",
        2,
        "Why can health data from a clinic wearable programme need additional protection?",
        "Health data can be special category data, which attracts stricter conditions under UK data protection law",
        [
          "Health readings stop being personal data once a wearable collects them",
          "Additional protection only exists in United States hospital films, not UK law",
          "Any health reading may be sold freely once a privacy notice exists"
        ],
        3,
        "Correct. Health data often needs stricter conditions. A notice alone does not make selling it freely acceptable.",
        "Not quite. Wearable health readings linked to people remain sensitive personal data under UK rules."
      ),
      short(
        "week-14-breaches-special-q3",
        "A pharmacy laptop with customer prescription histories is stolen. Explain two actions the pharmacy should consider, and say why not every incident is automatically reported to the ICO in the same way.",
        "Mention assessment of risk to people, containment or recovery, and the idea that ICO notification depends on risk rather than happening for every event. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-14-copyright-basics",
    "Copyright basics",
    "Explain copyright as protection for original creative work, not a free-for-all.",
    "Teaching",
    4,
    [
      "Copyright protects original creative work such as writing, music, film, artwork, photographs and many kinds of software code. In the UK, copyright usually arises automatically when a qualifying work is created. You do not normally need to register it for basic protection to exist.",
      "Copyright gives the owner control over copying, sharing, adapting and publicly communicating the work. Using someone else's work in a product, advert or game without permission can infringe copyright, even if you found the file online. Intellectual property (IP) is the wider family of rights that includes copyright, patents and trade marks.",
      {
        title: "Automatic does not mean optional",
        text: "Automatic protection means the right can exist without a registration form. It does not mean other people may reuse the work as they like."
      }
    ],
    [
      mc(
        "week-14-copyright-basics",
        1,
        "Which statement about UK copyright is most accurate?",
        "Copyright can protect original creative work such as art, music, film and software code, and it often arises automatically",
        [
          "Copyright only protects inventions that are registered as patents",
          "Copyright never covers software code in the United Kingdom",
          "Copyright exists only after a United States court stamp is posted to the UK"
        ],
        2,
        "Correct. Copyright covers many creative works, including software code, and often arises without a registration step.",
        "Not quite. Patents are a different right. Software can be protected by copyright in the UK, and a United States court stamp is not required."
      ),
      mc(
        "week-14-copyright-basics",
        2,
        "A marketing team downloads an artist's illustration from a social feed and puts it on product packaging without asking. What is the main IP concern?",
        "The illustration may be protected by copyright, so using it without permission can infringe the owner's rights",
        [
          "Social feeds delete copyright for every image on sight",
          "Packaging never uses artistic works, so copyright cannot apply",
          "Only patents can protect illustrations"
        ],
        0,
        "Correct. Finding an image online does not grant reuse rights. Copyright may still belong to the artist or their licensee.",
        "Not quite. Online availability does not wipe copyright, and patents are not the usual right for an illustration."
      )
    ]
  ),

  build(
    "week-14-reuse-public",
    "Publicly available is not free to reuse",
    "Challenge the myth that anything online can be copied into a commercial product.",
    "Teaching",
    4,
    [
      "Publicly available content is not automatically free to reuse. A blog post, a photo on a portfolio site, a game sprite shared for viewing, or a tutorial video can still be protected by copyright. 'I can see it' is not the same as 'I may copy it into my product'.",
      "Businesses should check the licence terms, ask for permission, use licensed stock, or create original work. Credit alone does not always make reuse lawful. Some creators offer open licences that allow reuse with conditions; those conditions still matter.",
      {
        title: "Seen online ≠ owned by you",
        text: "Before staff drop an image, track or code snippet into a commercial build, ask who owns it and what permission exists. Guessing is how infringement claims start."
      }
    ],
    [
      mc(
        "week-14-reuse-public",
        1,
        "Which statement is accurate?",
        "Content that is publicly available online is not automatically free for a business to copy into its products",
        [
          "Anything on the public web may be reused commercially with no limits",
          "Public visibility always transfers copyright to the first viewer",
          "Only printed books keep copyright; websites never do"
        ],
        1,
        "Correct. Public access and permission to reuse are different ideas. Copyright can still apply online.",
        "Not quite. Websites and other online works can be protected. Seeing content does not transfer ownership."
      ),
      mc(
        "week-14-reuse-public",
        2,
        "Pixel Forge Games finds a character design on an art site with no price tag. What should it do before using the design in a paid game?",
        "Check the licence or ask for permission, because a missing price tag does not mean free commercial reuse",
        [
          "Use it immediately, because unpaid pages have no owners",
          "Trace the design lightly and assume copyright disappears",
          "Upload it to another site first so the original right ends"
        ],
        3,
        "Correct. The studio needs permission or a suitable licence. Free-to-view is not the same as free-to-sell.",
        "Not quite. Copying, tracing or re-uploading does not create a lawful commercial right on its own."
      )
    ]
  ),

  build(
    "week-14-open-source",
    "Open-source software still has conditions",
    "Explain that open-source licences grant permission with rules the business must follow.",
    "Teaching",
    4,
    [
      "Open-source software is software released under a licence that allows people to use, study, change or share it under stated conditions. Those conditions vary. Some licences require you to credit the authors. Some require you to share changes under the same licence. Some limit how trade marks are used.",
      "Open source is not the same as 'no rules'. A business that drops open-source code into a product without reading the licence can break the licence terms. That can create legal and reputational problems, especially if the product is sold. Good practice is to keep a list of components, read each licence, and follow the conditions.",
      {
        title: "Permission with homework",
        text: "Open-source can be a smart choice. It still needs licence compliance, just as paid software needs a valid licence."
      }
    ],
    [
      mc(
        "week-14-open-source",
        1,
        "Which statement about open-source software is accurate?",
        "Open-source licences still set conditions that users and businesses must follow",
        [
          "Open-source means the code has no licence and no conditions at all",
          "Open-source software may only be used by charities, never by companies",
          "Reading an open-source licence is unnecessary once the download finishes"
        ],
        2,
        "Correct. Open-source grants permissions through a licence, and the conditions in that licence still apply.",
        "Not quite. Companies can use open-source when they meet the licence terms. The licence does not vanish after download."
      ),
      mc(
        "week-14-open-source",
        2,
        "A studio ships a game that includes open-source audio code but removes the required attribution file. What is the issue?",
        "The studio may have broken the licence conditions, even though the code was open-source",
        [
          "Attribution files are illegal in the UK, so removing them is required",
          "Open-source licences ban all commercial games, so the whole release is impossible",
          "Audio code can never be open-source, so attribution never matters"
        ],
        0,
        "Correct. Missing required credit can breach the licence. Open-source permission depends on meeting its conditions.",
        "Not quite. Attribution is often required, commercial use can be allowed, and audio libraries can be open-source."
      )
    ]
  ),

  build(
    "week-14-ip-classify",
    "Sorting copyright, patents and trade marks",
    "Classify examples into copyright, patent or trade mark protection.",
    "Classification",
    5,
    [
      "Intellectual property comes in different forms. Copyright often protects creative expression such as writing, music, artwork and code. Patents can protect qualifying inventions that meet legal tests such as novelty and inventive step. Trade marks protect signs that identify the origin of goods or services, such as a brand name or logo used in trade.",
      "Learners sometimes mix these up. A game's soundtrack is usually a copyright issue. A new technical solution that meets patent tests may be a patent issue. A studio logo used on boxes is usually a trade mark issue. One product can involve all three.",
      {
        title: "Match the right to the subject",
        text: "Ask what is being protected: creative expression, a qualifying invention, or a brand sign used in trade."
      }
    ],
    [
      classify(
        "week-14-ip-classify-q1",
        "Sort each example into copyright, patent or trade mark.",
        [
          { id: "copyright", label: "Copyright" },
          { id: "patent", label: "Patent" },
          { id: "trademark", label: "Trade mark" }
        ],
        [
          {
            id: "ip1",
            text: "An original soundtrack composed for a studio's new game",
            correctCategoryId: "copyright"
          },
          {
            id: "ip2",
            text: "A registered brand name printed on every product box",
            correctCategoryId: "trademark"
          },
          {
            id: "ip3",
            text: "A novel drone routing method that meets patent legal tests and is granted protection",
            correctCategoryId: "patent"
          },
          {
            id: "ip4",
            text: "Source code written by the studio's developers for game physics",
            correctCategoryId: "copyright"
          },
          {
            id: "ip5",
            text: "A distinctive logo customers use to recognise the company",
            correctCategoryId: "trademark"
          },
          {
            id: "ip6",
            text: "A granted patent for a new battery management invention used in wearables",
            correctCategoryId: "patent"
          }
        ],
        {
          correct:
            "Well sorted. Creative works and code are typically copyright. Brand names and logos are trade marks. Qualifying granted inventions sit with patents.",
          incorrect:
            "Not quite. Soundtracks and code are usually copyright. Logos and brand names are trade marks. Only qualifying inventions that meet patent tests belong under patents."
        }
      ),
      mc(
        "week-14-ip-classify",
        2,
        "Why might one virtual reality game involve copyright, a trade mark and possibly a patent?",
        "The art and code can be copyright, the brand name a trade mark, and a novel technical solution might qualify for patent protection if legal tests are met",
        [
          "Every game automatically receives all three rights with no further conditions",
          "Trade marks replace copyright as soon as a game is sold online",
          "Patents are the only IP right that can ever apply to games"
        ],
        0,
        "Correct. Different parts of a product can attract different IP rights. Patents still depend on meeting legal tests.",
        "Not quite. Rights are not automatic in every form, and one right does not simply replace the others."
      )
    ]
  ),

  build(
    "week-14-patents-basics",
    "What patents protect",
    "Explain patents as protection for qualifying inventions, not for every idea.",
    "Teaching",
    4,
    [
      "A patent can protect a qualifying invention. In simple Level 2 terms, that usually means a new technical solution that meets legal tests such as novelty and inventive step, and that is capable of industrial application. Patent protection is not automatic. An application is examined, and many ideas never become granted patents.",
      "Patents are territorial and time-limited. A UK patent does not automatically give worldwide rights. Holding a patent can let the owner stop others from using the invention without permission, or licence it. Businesses use patents when the technical edge is valuable enough to justify the cost and disclosure that come with applying.",
      {
        title: "Invention, not wish",
        text: "Saying 'we should have a patent on the idea of using AI in shops' is too vague. Patents relate to specific qualifying inventions, not broad wishes."
      }
    ],
    [
      mc(
        "week-14-patents-basics",
        1,
        "Which statement about patents is accurate?",
        "Patents can protect qualifying inventions that meet legal tests; protection is not automatic for every idea",
        [
          "Every business idea becomes a patent as soon as someone writes it in a notebook",
          "Patents automatically cover all software worldwide with no application",
          "Patents only protect logos and brand colours"
        ],
        2,
        "Correct. Patents need an application and legal tests. Ideas and logos are not patented simply by thinking of them.",
        "Not quite. Notebooks do not grant patents, software is not automatically patented worldwide, and logos are usually trade marks."
      ),
      mc(
        "week-14-patents-basics",
        2,
        "Why might a small company choose not to apply for a patent even if it has a clever technical method?",
        "Applications take time and money, require disclosure, and not every method will meet the legal tests for a grant",
        [
          "Patents are free, instant and secret forever, so refusing one is irrational",
          "UK companies are banned from owning patents",
          "A patent always appears automatically after the first customer demo"
        ],
        0,
        "Correct. Cost, disclosure and the chance of refusal are real reasons a business may use other strategies, such as copyright in code or keeping know-how confidential where lawful.",
        "Not quite. Patents are not free, automatic or permanently secret, and UK companies can own them when granted."
      )
    ]
  ),

  build(
    "week-14-patents-not-ideas",
    "Ideas, software and patent limits",
    "Reinforce that patents do not automatically cover ideas or all software.",
    "Teaching",
    4,
    [
      "People sometimes say 'we should patent that idea' when they mean a business concept, a game genre or a vague plan. Patents do not automatically protect ideas in the abstract. They relate to inventions that meet legal requirements. Many software-related ideas will not qualify, or may be better protected with copyright in the code, trade secrets where lawful, or contracts.",
      "This does not mean software can never relate to a patent. Some technical inventions implemented in software may qualify. The Level 2 point is caution: do not claim that every app, algorithm description or brainstorm note is patented. Do not claim that patents cover all software automatically.",
      {
        title: "Pick the right shield",
        text: "Copyright often protects code and assets. Trade marks protect brand signs. Patents may protect qualifying inventions. Contracts and careful disclosure protect confidential know-how. Match the shield to the risk."
      }
    ],
    [
      mc(
        "week-14-patents-not-ideas",
        1,
        "A student invents a new puzzle-game idea in a notebook. What is the most accurate Level 2 statement?",
        "A bare idea is not automatically patented; other protections such as copyright in finished assets may be more relevant later",
        [
          "The notebook page is already a worldwide software patent",
          "All game ideas are patented under UK law without filing",
          "Trade marks are granted for every notebook sketch overnight"
        ],
        1,
        "Correct. Ideas alone are not automatic patents. Finished creative work may attract copyright, and brand signs may later be trade marks.",
        "Not quite. Filing and legal tests matter for patents, and sketches do not mint trade marks overnight."
      ),
      mc(
        "week-14-patents-not-ideas",
        2,
        "Which claim should you avoid in a Level 2 answer?",
        "All software is automatically patented in the UK as soon as it runs",
        [
          "Some technical inventions implemented in software may qualify for patent protection if legal tests are met",
          "Copyright can protect original source code",
          "Open-source licences can still impose conditions on reuse"
        ],
        3,
        "Correct. Automatic patenting of all software is inaccurate. The other statements are safer Level 2 points.",
        "Not quite. The unsafe claim is the automatic all-software patent. The other options are careful and accurate enough for this level."
      )
    ]
  ),

  build(
    "week-14-ip-emerging",
    "Why emerging tech needs IP awareness",
    "Explain why robotics, AI, games and wearables create intellectual property decisions early.",
    "Teaching",
    4,
    [
      "Emerging technology projects create valuable intangibles quickly: unique code, trained models' training data licences, industrial designs, brand names and technical methods. A drone start-up may invent a routing method, ship an app, and launch a brand in one quarter. If ownership and licences are unclear, investment, hiring and sales become harder.",
      "IP awareness is not only about suing rivals. It helps a business know what it can sell, what it can share with partners, and what it must not copy. It also reduces the risk of shipping a product that depends on someone else's work without permission. For Level 2, the skill is spotting which right or licence question is in play before launch.",
      {
        title: "Ask before you ship",
        text: "Who created this? Who owns it? What licence sits under that library? Is the brand clear to use? Those questions belong in the project plan, not only in a panic after release."
      }
    ],
    [
      mc(
        "week-14-ip-emerging",
        1,
        "Why do emerging technology projects need early IP awareness?",
        "They quickly create code, brands, creative assets and technical methods whose ownership and licences affect what the business can sell or share",
        [
          "Emerging technology never involves creative or technical assets",
          "IP questions only appear after a business has traded for twenty years",
          "Only paper books need intellectual property thinking"
        ],
        2,
        "Correct. Fast-moving digital products create intangible assets early, so ownership and licence questions arrive before launch.",
        "Not quite. Code, brands and methods appear quickly in emerging tech, and IP is not limited to paper books or decades-old firms."
      ),
      mc(
        "week-14-ip-emerging",
        2,
        "A wearable start-up wants to partner with a clinic and reuse an open-source dashboard. Which early question is most useful?",
        "Who will own new joint work, and what conditions does the open-source dashboard licence impose?",
        [
          "Whether the clinic building has blue doors",
          "Whether United States patent numbers can replace reading the licence",
          "Whether open-source means no conditions apply to commercial partners"
        ],
        0,
        "Correct. Partnership ownership and open-source conditions are practical IP questions before the work is shared or sold.",
        "Not quite. Building colour does not settle ownership, and open-source still has licence conditions that partners must follow."
      )
    ]
  ),

  build(
    "week-14-innovation-protect",
    "Protecting innovation in business",
    "Apply IP choices when a business develops emerging technology products.",
    "Teaching",
    5,
    [
      "When a business innovates, it should ask what needs protecting and which tool fits. Original art, writing and code often rely on copyright. Brand names and logos rely on trade marks. Qualifying inventions may justify a patent application. Confidential processes may be protected with access controls and contracts rather than public patent disclosure.",
      "Emerging technology projects also create shared-risk moments: contractors contribute code, open-source libraries are included, and artificial intelligence (AI) tools help generate text or images. Ownership and licence terms should be agreed early. For AI-generated outputs, UK law and practice are still developing in places, so avoid definitive classroom claims that every AI output is or is not protected. Safer advice is to check contracts, keep human creative input clear, and avoid copying protected third-party work.",
      {
        title: "Plan before you publish",
        text: "Launching a product without checking licences, contractor agreements and brand clearance is how avoidable disputes begin."
      }
    ],
    [
      mc(
        "week-14-innovation-protect",
        1,
        "A start-up builds a wearable prototype with a contractor. What is a sensible IP step?",
        "Agree in writing who owns the code, designs and data, and check licences for any third-party components",
        [
          "Assume the contractor owns nothing and no agreement is needed",
          "Publish every secret manufacturing step on social media before filing anything",
          "Ignore open-source licences because start-ups are exempt"
        ],
        2,
        "Correct. Clear agreements and licence checks reduce later disputes about ownership and reuse.",
        "Not quite. Silence, public disclosure of secrets and ignoring licences create risk rather than removing it."
      ),
      mc(
        "week-14-innovation-protect",
        2,
        "Which statement about AI-generated content is the most careful for Level 2?",
        "Rules around protection of AI-generated content are still developing in places, so businesses should check contracts and avoid copying other people's protected work",
        [
          "Every AI image is automatically copyrighted to the prompt writer under all UK law with no debate",
          "AI outputs can never create any legal risk for a business",
          "United States AI cases automatically settle UK classroom answers for every product"
        ],
        0,
        "Correct. Avoid definitive claims on unsettled points. Focus on contracts, human creative input and not copying protected third-party work.",
        "Not quite. Sweeping claims and imported foreign case outcomes are unsafe at this level."
      ),
      short(
        "week-14-innovation-protect-q3",
        "A small studio is about to release a mobile game that uses original art, an open-source physics library and a new brand name. Explain two IP actions the studio should take before release.",
        "Mention different rights or checks, such as copyright in art, complying with the open-source licence, and protecting or clearing the brand name. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-14-tracking-intro",
    "Tracking and monitoring at work",
    "Introduce workplace and customer tracking as a legal and ethical issue for emerging technology.",
    "Teaching",
    4,
    [
      "Tracking means collecting information about where people are, what they do, or how they use a service. Emerging technologies make this easier: delivery apps log routes, wearables record activity, cameras watch warehouse floors, and websites store cookies or similar identifiers. Monitoring can include reviewing those records, listening to calls or watching screen activity.",
      "Tracking is not automatically unlawful. Many businesses need some monitoring for safety, security, training or service quality. Problems arise when monitoring is secret, excessive, poorly explained, or used for purposes people would not expect. Both legal rules and ethical fairness apply.",
      {
        title: "Purpose first",
        text: "Before switching a tracker on, ask what problem it solves, what data it collects, who sees it, and how long it is kept."
      }
    ],
    [
      mc(
        "week-14-tracking-intro",
        1,
        "Which statement about workplace monitoring is accurate?",
        "Monitoring is not automatically unlawful, but it should be necessary, proportionate and explained to people",
        [
          "Any monitoring of staff is automatically a criminal offence in every UK workplace",
          "Secret, round-the-clock tracking needs no justification if the software is modern",
          "Only United States employment law decides UK monitoring questions"
        ],
        1,
        "Correct. Monitoring can be lawful when justified and transparent. Secrecy and excess create legal and ethical risk.",
        "Not quite. UK workplaces can monitor with care. Modern software does not remove the need for justification, and UK rules matter for UK employers."
      ),
      mc(
        "week-14-tracking-intro",
        2,
        "A retailer records which shelves customers stop at using cameras and AI. What should it consider first?",
        "The purpose of the tracking, what personal data is created, and whether less intrusive options would work",
        [
          "Only the camera brand colour",
          "Whether the shop can hide the cameras forever with no signs",
          "Whether United States malls use the same brand of camera"
        ],
        0,
        "Correct. Purpose, data protection and less intrusive alternatives come before hardware preferences or foreign shopping centres.",
        "Not quite. Hiding cameras and copying overseas malls do not replace a clear UK purpose and transparency assessment."
      )
    ]
  ),

  build(
    "week-14-monitoring-lawful",
    "Necessity, proportionality and transparency",
    "Explain the tests that keep monitoring closer to lawful and fair practice.",
    "Teaching",
    5,
    [
      "Three ideas help learners judge monitoring. Necessity asks whether the business needs this monitoring to achieve a real purpose. Proportionality asks whether the method is no more intrusive than needed. Transparency asks whether people are told, in clear language, that monitoring happens and why.",
      "A logistics firm may need vehicle location during paid delivery hours for safety and customer updates. That is different from reading a driver's private messages without a strong reason. A call centre may record calls for training if staff and callers are informed. Recording every toilet break on a public dashboard would struggle on proportionality and fairness.",
      {
        title: "Narrow the lens",
        text: "Collect less where you can, limit who can view the records, set retention periods, and say what you are doing. Those steps support both compliance and trust."
      }
    ],
    [
      mc(
        "week-14-monitoring-lawful",
        1,
        "Which monitoring design best matches necessity and proportionality?",
        "Logging van locations during delivery shifts for safety and customer updates, with access limited to supervisors who need it",
        [
          "Streaming drivers' personal phone photo albums to the whole office",
          "Hiding audio bugs in staff lockers with no notice",
          "Publishing each employee's exact toilet-break times on a public website"
        ],
        2,
        "Correct. Shift-time location for a clear operational purpose, with limited access, is closer to necessary and proportionate monitoring.",
        "Not quite. Personal albums, secret locker bugs and public toilet-break boards are intrusive and hard to justify."
      ),
      mc(
        "week-14-monitoring-lawful",
        2,
        "Why does transparency matter when a business monitors staff or customers?",
        "People should understand that monitoring happens and why, which supports fairness and helps meet expectations under data protection practice",
        [
          "Transparency means publishing every password on the shop window",
          "If monitoring is useful, nobody ever needs to be told",
          "Transparency is only required for paper forms from 1990"
        ],
        0,
        "Correct. Clear notice supports lawful, fair processing. Usefulness alone does not justify secrecy.",
        "Not quite. Transparency is about explaining monitoring, not leaking passwords or treating it as optional history."
      ),
      mc(
        "week-14-monitoring-lawful",
        3,
        "A manager wants always-on webcam surveillance of a home worker's bedroom for 'motivation'. What is the strongest objection?",
        "The monitoring is highly intrusive and unlikely to be proportionate to any normal work purpose",
        [
          "Webcams are illegal in every UK home for any reason",
          "Motivation is the only lawful basis recognised by UK GDPR",
          "Home workers have no privacy interests once they answer one email"
        ],
        1,
        "Correct. Bedroom webcams for vague motivation fail ordinary necessity and proportionality thinking.",
        "Not quite. Some camera use can be lawful with care, but this example is excessive. Motivation is not a free pass."
      )
    ]
  ),

  build(
    "week-14-consent-notice",
    "Privacy notices and real consent",
    "Separate privacy information from valid consent, and flag bundled or forced ticks.",
    "Teaching",
    5,
    [
      "A privacy notice tells people how their personal data will be used, who will see it, how long it may be kept, and what rights they have. Providing a notice is part of being fair and transparent. It is not the same thing as getting consent.",
      "Where consent is the lawful basis, it must be freely given, specific, informed and unambiguous. Pre-ticked boxes, bundled 'agree to everything to use the service' ticks, and quiet changes buried in long terms are poor practice. Accepting a privacy notice is not automatically valid consent for every later use of data.",
      {
        title: "Notice informs; consent permits",
        text: "Use a notice to explain. Use consent only when that is the basis you rely on, and then make the choice real, separate and easy to withdraw."
      }
    ],
    [
      mc(
        "week-14-consent-notice",
        1,
        "Which statement is accurate?",
        "Accepting or acknowledging a privacy notice is not automatically the same as giving valid consent",
        [
          "A privacy notice is always identical to consent under UK GDPR",
          "Consent is proven whenever a notice PDF exists on a website",
          "People who open a notice lose all data rights"
        ],
        2,
        "Correct. Notices and consent do different jobs. Acknowledgement of information is not automatically permission.",
        "Not quite. Opening or accepting a notice does not wipe rights, and it does not by itself prove valid consent for every use."
      ),
      mc(
        "week-14-consent-notice",
        2,
        "A fitness app will not install unless the user accepts personalised advertising, health research sharing and location tracking in one forced tick. What is the concern?",
        "Consent may not be freely given or specific if essential access is bundled with many extra purposes",
        [
          "Forced bundling always improves consent quality",
          "Fitness apps are exempt from all UK data protection ideas",
          "One tick can never raise an ethical question if the colours look friendly"
        ],
        0,
        "Correct. Bundled, forced consent for many purposes sits poorly with 'freely given' and 'specific'.",
        "Not quite. Friendly design and app category do not repair coerced or unclear consent."
      )
    ]
  ),

  build(
    "week-14-collection-classify",
    "Appropriate versus excessive collection",
    "Classify data-collection choices as appropriate or excessive for the stated purpose.",
    "Classification",
    5,
    [
      "Data minimisation means collecting what you need for the purpose, not everything a sensor can capture. Appropriate collection fits the job: a courier needs a delivery address; a payroll team needs bank details for wages; a support desk may need an order number.",
      "Excessive collection grabs more than the purpose needs: a torch app demanding continuous location and contacts; a warehouse badge that also scrapes personal social media; a clinic questionnaire that asks for unrelated financial passwords. Excessive collection creates legal and ethical risk even when the technology makes it easy.",
      {
        title: "Match data to purpose",
        text: "If you cannot explain why a field is needed for the stated purpose, question whether it should be collected."
      }
    ],
    [
      classify(
        "week-14-collection-classify-q1",
        "Sort each collection choice as appropriate or excessive for the stated purpose.",
        [
          { id: "appropriate", label: "Appropriate collection" },
          { id: "excessive", label: "Excessive collection" }
        ],
        [
          {
            id: "ce1",
            text: "Taking a delivery address so a parcel can be dropped off",
            correctCategoryId: "appropriate"
          },
          {
            id: "ce2",
            text: "A simple calculator app demanding 24-hour location, microphone and contacts before it adds numbers",
            correctCategoryId: "excessive"
          },
          {
            id: "ce3",
            text: "Asking an employee for bank details needed to pay wages",
            correctCategoryId: "appropriate"
          },
          {
            id: "ce4",
            text: "A shop loyalty signup that also requires a full medical history for a bread discount",
            correctCategoryId: "excessive"
          },
          {
            id: "ce5",
            text: "Logging which depot locker a worker opened during a shift for security after thefts",
            correctCategoryId: "appropriate"
          },
          {
            id: "ce6",
            text: "Recording a driver's private messaging apps outside working hours with no safety reason",
            correctCategoryId: "excessive"
          }
        ],
        {
          correct:
            "Well sorted. Address, wage details and focused locker logs can fit clear purposes. Always-on personal intrusion and unrelated medical histories for a bread discount do not.",
          incorrect:
            "Not quite. Ask whether the data is needed for the stated purpose. Delivery, wages and targeted security can be appropriate. Forced medical histories and private off-duty message grabs are excessive."
        }
      ),
      mc(
        "week-14-collection-classify",
        2,
        "Why is excessive collection a problem even when storage is cheap?",
        "More personal data means more risk if something goes wrong, and it may fail fairness and data-minimisation expectations",
        [
          "Cheap storage deletes all legal duties automatically",
          "Extra unused data always improves consent quality",
          "UK law requires every app to collect contacts and location"
        ],
        0,
        "Correct. Cheap disks do not cancel risk or fairness. Collecting less is often safer and clearer.",
        "Not quite. Storage cost does not remove duties, and UK law does not demand maximum collection."
      )
    ]
  ),

  build(
    "week-14-scenario-games",
    "Pixel Forge Games: IP in a studio",
    "Apply copyright, licences and ethics to a games studio scenario.",
    "Application",
    5,
    [
      "Pixel Forge Games is finishing a fantasy adventure. A junior artist finds concept art on a public portfolio site and drops edited versions into a trailer. A programmer pastes an open-source inventory module into the build but deletes the attribution file to 'keep the credits tidy'. Marketing wants to claim the trailer music was 'fully patented' because the melody felt new.",
      "The studio also uses an AI image helper for mood boards. Leaders disagree about whether every AI output is automatically theirs to sell. Players will pay for the game, so commercial reuse rules matter. Legal issues include copyright and licence conditions. Ethical issues include honesty with players and respect for other creators.",
      {
        title: "Stay with IP and honesty",
        text: "Focus on permission, licences and careful claims. Do not turn the answer into a hardware shopping list."
      }
    ],
    [
      mc(
        "week-14-scenario-games",
        1,
        "What is the strongest concern about the portfolio concept art in the trailer?",
        "Publicly available art is not automatically free to reuse in a commercial trailer without permission or a licence",
        [
          "Portfolio sites delete copyright for all fantasy images",
          "Trailers never use artistic works, so copyright cannot apply",
          "Editing an image always transfers ownership to Pixel Forge overnight"
        ],
        2,
        "Correct. Seeing art online does not grant commercial reuse rights. Permission or a suitable licence is needed.",
        "Not quite. Editing or commercial trailers do not wipe the original owner's rights by magic."
      ),
      mc(
        "week-14-scenario-games",
        2,
        "Why is deleting the open-source attribution file a problem?",
        "Open-source permission usually depends on meeting licence conditions such as keeping required credits",
        [
          "Attribution files are banned in UK games",
          "Open-source modules can never be used in commercial games under any licence",
          "Credits only matter for patents, never for software licences"
        ],
        0,
        "Correct. Open-source still has conditions. Removing required credit can breach the licence.",
        "Not quite. Many licences allow commercial use when conditions are met, and credits often matter."
      ),
      mc(
        "week-14-scenario-games",
        3,
        "Which claim about the new melody should marketing avoid?",
        "Saying the melody is 'fully patented' simply because it felt new",
        [
          "Checking whether copyright in the finished track belongs to the studio or a composer under contract",
          "Keeping records of who created the music and on what terms",
          "Avoiding definitive claims that every AI mood-board image is settled UK copyright in the studio's favour"
        ],
        1,
        "Correct. Patents do not automatically attach to a new-feeling melody. Copyright and contracts are the usual tools for music, and AI ownership claims should stay careful.",
        "Not quite. The unsafe move is the automatic patent boast. The other options show careful IP practice."
      )
    ]
  ),

  build(
    "week-14-scenario-retail",
    "Retail: AI personalisation",
    "Apply data protection and ethics to retail artificial intelligence personalisation.",
    "Application",
    5,
    [
      "Harbour Lane Retail wants an artificial intelligence (AI) tool that personalises offers on its website and in its app. The tool would use purchase history, browsing behaviour and approximate location. Leaders assume consent is the only possible lawful basis and plan a single pre-ticked box that says customers accept the privacy notice, marketing, analytics and sale of profiles to partners.",
      "The data team also wants to store inferred health interests from shopping lists, such as pregnancy or medical diets, for 'better ads'. Some staff argue that if a rival in another country does this, UK law must allow it too. Customers will see friendlier offers if the system works, but only if the legal and ethical choices are sound.",
      {
        title: "Basis, notice and special data",
        text: "Think about lawful bases, what a notice can and cannot do, and why inferred health interests need extra care."
      }
    ],
    [
      mc(
        "week-14-scenario-retail",
        1,
        "What is wrong with the leaders' assumption that consent is the only lawful basis?",
        "UK GDPR provides several lawful bases; consent is one option, not the only one",
        [
          "Consent is illegal for every retail website in the UK",
          "Retailers never process personal data, so bases never matter",
          "Only United States consent rules can be used by UK shops"
        ],
        2,
        "Correct. Consent matters, but other lawful bases exist and must be chosen carefully for each purpose.",
        "Not quite. UK shops do process personal data under UK rules, and consent is not banned outright."
      ),
      mc(
        "week-14-scenario-retail",
        2,
        "Why is the pre-ticked 'accept the privacy notice and everything else' box a weak design?",
        "Acknowledging a notice is not automatically valid consent, and bundling many purposes in a forced tick undermines freely given, specific consent",
        [
          "Pre-ticked boxes are the only form of consent the ICO recommends for every purpose",
          "Privacy notices forbid all analytics forever",
          "Partner sharing becomes lawful whenever a box is coloured green"
        ],
        0,
        "Correct. Notices inform; consent must be clear and specific where used. Bundled forced ticks are poor practice.",
        "Not quite. Colour and presence of a notice do not repair unclear or coerced permission."
      ),
      short(
        "week-14-scenario-retail-q3",
        "Explain why inferred health interests from shopping lists need careful handling, and give one better approach Harbour Lane Retail could take before using that data for ads.",
        "Mention that health-related data can receive additional protection, and suggest a safer step such as avoiding that inference, separating purposes, or taking specialist advice before processing. Write at least 200 characters. Paste is disabled.",
        200
      )
    ]
  ),

  build(
    "week-14-scenario-logistics",
    "Logistics: tracking deliveries and drivers",
    "Apply monitoring principles to a logistics tracking scenario.",
    "Application",
    5,
    [
      "Northbridge Logistics trials an app that tracks parcel scans and van locations during shifts so customers can see narrow delivery windows. Supervisors can view live maps. A regional manager then asks for continuous tracking of drivers' personal phones after work 'to build a culture of hustle', without telling the drivers, and wants the heat maps posted on a staff noticeboard.",
      "The company already tells drivers that shift-time vehicle location is used for safety and customer updates. Works council representatives ask whether after-hours personal phone tracking is necessary or proportionate. A lost handset with customer addresses also raises breach questions, including whether every incident must go to the ICO.",
      {
        title: "Shift purpose versus after-hours intrusion",
        text: "Separate the justified delivery tracking from the secret personal-phone plan."
      }
    ],
    [
      mc(
        "week-14-scenario-logistics",
        1,
        "Which part of the plan is closest to necessary and transparent monitoring?",
        "Tracking vans during paid delivery shifts for safety and customer updates, with drivers informed",
        [
          "Secret continuous tracking of personal phones after work for 'hustle'",
          "Publishing private after-hours heat maps on a public noticeboard",
          "Hiding the existence of any tracking from staff and customers forever"
        ],
        2,
        "Correct. Informed shift-time vehicle tracking for clear purposes is the defensible part of the plan.",
        "Not quite. Secret after-hours personal tracking and public heat maps fail ordinary necessity, proportionality and transparency."
      ),
      mc(
        "week-14-scenario-logistics",
        2,
        "A handset with customer addresses is lost. Which statement is most accurate?",
        "The company should assess the risk to people; not every breach must be reported to the ICO",
        [
          "Every lost device must be ignored if no journalist calls",
          "Every possible incident must be reported to the ICO within one minute with no assessment",
          "Only United States breach rules apply because the vans use satellite maps"
        ],
        0,
        "Correct. Assess risk, contain the incident and report when the threshold is met. Blind extremes either way are unsafe.",
        "Not quite. UK organisations assess and record incidents; satellite maps do not import United States law as a replacement."
      ),
      mc(
        "week-14-scenario-logistics",
        3,
        "Why is posting after-hours personal-phone heat maps on a noticeboard a problem?",
        "It is highly intrusive, weakly linked to delivery work, and lacks a fair, proportionate purpose",
        [
          "Heat maps are illegal in every logistics firm for any shift-time safety use",
          "Noticeboards automatically make any monitoring proportionate",
          "Drivers lose all privacy interests when they accept a uniform"
        ],
        1,
        "Correct. After-hours personal tracking published to colleagues is excessive and unfair in this scenario.",
        "Not quite. Some shift-time safety monitoring can be justified. Uniforms and noticeboards do not wipe privacy concerns."
      )
    ]
  ),

  build(
    "week-14-scenario-health",
    "Healthcare and fitness wearables",
    "Apply data protection and ethics to healthcare and fitness wearable programmes.",
    "Application",
    5,
    [
      "Meadow Clinic partners with a fitness wearable supplier for a voluntary wellbeing programme. Staff who join share step counts with a coach. The supplier later offers a 'premium insight' add-on that uploads heart-rate variability and sleep data to train an AI model, and asks clinic managers to enable it for everyone by default, including people who never joined the programme.",
      "A manager suggests that accepting the original privacy notice means valid consent for the new AI training use. Another wants to sell identified health insights to advertisers because the data 'came from a watch, not a hospital'. A nurse reminds the team that health data can receive additional protection, and that people should still be able to say no without losing unrelated workplace benefits.",
      {
        title: "Health data and real choice",
        text: "Focus on special protection for health data, purpose changes, and whether consent is freely given."
      }
    ],
    [
      mc(
        "week-14-scenario-health",
        1,
        "Why is enabling the AI add-on for everyone by default a poor approach?",
        "It ignores choice, may process health-related data without a proper basis, and treats non-joiners as if they had opted in",
        [
          "Default enablement is required for every UK clinic wearable",
          "Watches delete all data-protection duties",
          "Non-joiners automatically consent when a manager likes AI"
        ],
        2,
        "Correct. Default enrolment into new health-data uses undermines control and careful compliance.",
        "Not quite. Wearables still involve personal data duties, and manager enthusiasm is not consent."
      ),
      mc(
        "week-14-scenario-health",
        2,
        "Which reply best corrects the manager who equates the old privacy notice with consent for AI training?",
        "A privacy notice informs people; it is not automatically valid consent for a new, separate processing purpose",
        [
          "Privacy notices are illegal, so consent is impossible",
          "Any old notice permanently authorises every future commercial sale",
          "United States notice rules replace UK GDPR for clinic staff data"
        ],
        0,
        "Correct. New purposes need fresh assessment. Notice and consent are different tools.",
        "Not quite. Notices remain important, and they do not permanently unlock every later use or import foreign law as a replacement."
      ),
      mc(
        "week-14-scenario-health",
        3,
        "Why is 'it came from a watch, not a hospital' a weak reason to sell identified health insights?",
        "Health data can still receive additional protection when it relates to people's health, regardless of whether a hospital produced it",
        [
          "Only paper hospital files ever count as health data in the UK",
          "Advertising partners delete special-category risks on contact",
          "Watches are outside all UK data protection ideas"
        ],
        1,
        "Correct. The sensitivity comes from what the data reveals about health, not only from the building it was created in.",
        "Not quite. Wearable health insights can still be high risk. Device type does not wipe UK protections."
      )
    ]
  ),

  activity(
    "week-14-reflection",
    "Consolidation and reflection",
    "Explain legal and ethical issues of using an emerging technology, and how a business should respond.",
    "Reflection",
    [
      heading("week-14-reflection-h", "Consolidation and reflection"),
      para(
        "week-14-reflection-p1",
        "This is formative practice. It is not official assignment evidence, and there is no model answer to copy. Pull the week together: legal versus ethical issues, data protection, intellectual property, and tracking or consent."
      ),
      para(
        "week-14-reflection-p2",
        "Choose a business and one emerging technology it might use. You may use Pixel Forge Games, Harbour Lane Retail, Northbridge Logistics or Meadow Clinic, or another business you know. Explain legal and ethical issues. Do not stop at naming a law."
      ),
      callout(
        "week-14-reflection-c1",
        "What to include",
        "For each issue, say why it arises and the impact on people or the business. Include at least one data protection point and one intellectual property or monitoring point. Say how the business should respond in a responsible way. Avoid United States law as if it replaced UK rules, and avoid definitive claims on unsettled AI copyright."
      ),
      reflection(
        "week-14-reflection-q",
        "Choose a business and one emerging technology. Explain two legal or ethical issues that could arise when it uses that technology. For each issue, explain why it happens and the impact. Then explain how the business should respond.",
        500,
        "Sentence starters: The business I chose is... The technology is... The first issue is... It arises because... The impact is... The second issue is... It arises because... The impact is... The business should respond by... Write at least 500 characters. Paste is disabled."
      )
    ],
    8
  )
];

const activityIds = week14Activities.map((item) => item.id);

if (activityIds.length !== 25 || new Set(activityIds).size !== 25) {
  console.error(`Expected 25 unique week-14 activities, found ${activityIds.length}.`);
  process.exit(1);
}
if (!activityIds.every((id) => id.startsWith("week-14-"))) {
  console.error("All week-14 activity IDs must start with week-14-.");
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

const studentText = learnerStrings(week14Activities).join("\n");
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
for (const act of week14Activities) {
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
  console.error("Duplicate block ids in week 14.");
  process.exit(1);
}
for (const letter of ["a", "b", "c", "d"]) {
  if (!positions.includes(letter)) {
    console.error(`Correct answers never use option ${letter}.`);
    process.exit(1);
  }
}

const requiredIdeas = [
  [/consent is one/i, "consent is one lawful basis"],
  [/not automatically free/i, "publicly available not free"],
  [/open-source licences still set conditions|licence conditions/i, "open-source conditions"],
  [/not every breach/i, "not every breach to ICO"],
  [/not automatically unlawful/i, "monitoring not automatically unlawful"],
  [/not automatically the same as giving valid consent|not automatically valid consent/i, "notice ≠ consent"],
  [/additional protection/i, "health data additional protection"],
  [/not automatic for every idea|not automatically patented/i, "patents not automatic"],
  [/United States/i, "US law contrast"],
  [/still developing/i, "AI copyright unsettled"]
];
for (const [pattern, label] of requiredIdeas) {
  if (!pattern.test(studentText)) {
    console.error(`Missing required legal accuracy idea: ${label}`);
    process.exit(1);
  }
}

const activitiesPath = path.join(ROOT, "activities.json");
const existing = JSON.parse(fs.readFileSync(activitiesPath, "utf8"));
const preservedIds = existing.filter((item) => !String(item.id || "").startsWith("week-14-")).map((item) => item.id);
const withoutWeek14 = existing.filter((item) => !String(item.id || "").startsWith("week-14-"));
if (preservedIds.length !== withoutWeek14.length) {
  console.error("Refusing to rewrite existing activities.");
  process.exit(1);
}
fs.writeFileSync(activitiesPath, `${JSON.stringify([...withoutWeek14, ...week14Activities], null, 2)}\n`);

const sessionsPath = path.join(ROOT, "sessions.json");
const sessions = JSON.parse(fs.readFileSync(sessionsPath, "utf8")).filter((item) => item.id !== "week-14-session");
sessions.push(
  envelope(
    "lp.content.session",
    "week-14-session",
    "0.1.0",
    {
      title: "Week 14 session",
      kind: "session",
      summary:
        "One 1.5-hour session on legal and ethical issues of emerging technologies, including data protection, intellectual property, tracking, monitoring and responsible business use.",
      sortOrder: 1,
      defaultOpen: true,
      status: "available"
    },
    { week: "week-14", activities: activityIds }
  )
);
fs.writeFileSync(sessionsPath, `${JSON.stringify(sessions, null, 2)}\n`);

const weeksPath = path.join(ROOT, "weeks.json");
const weeks = JSON.parse(fs.readFileSync(weeksPath, "utf8")).filter((item) => item.id !== "week-14");
weeks.push(
  envelope(
    "lp.content.week",
    "week-14",
    "0.1.0",
    {
      teachingWeek: 14,
      title: "Legal and Ethical Issues of Emerging Technologies",
      status: "planned",
      professionalPractice: "Explain legal and ethical issues of using emerging technologies",
      route: "week-14/"
    },
    {
      curriculum: "l2e-exploring-emerging-digital-technologies-curriculum",
      learningOutcomes: ["lo2"],
      assignment: "formative-practice",
      sessions: ["week-14-session"]
    }
  )
);
weeks.sort((a, b) => Number(a.metadata?.teachingWeek || 0) - Number(b.metadata?.teachingWeek || 0));
fs.writeFileSync(weeksPath, `${JSON.stringify(weeks, null, 2)}\n`);

const curriculumPath = path.join(ROOT, "curriculum.json");
const curriculum = JSON.parse(fs.readFileSync(curriculumPath, "utf8"));
if (!curriculum.relationships.weeks.includes("week-14")) curriculum.relationships.weeks.push("week-14");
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
for (const act of week14Activities) {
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
