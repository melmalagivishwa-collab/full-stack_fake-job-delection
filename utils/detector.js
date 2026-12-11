const freeEmailDomains = [
  "gmail.com",
  "yahoo.com",
  "outlook.com",
  "hotmail.com",
  "rediffmail.com",
];

// returns true if the text contains any of the given words
const hasAny = (text, words) => words.some((w) => text.includes(w));

const detectJob = ({ title, company, email, salary, description }) => {
  let score = 0;
  const reasons = [];

  // helper: if condition is true, add points and save the reason
  const addRule = (condition, points, reason) => {
    if (condition) {
      score += points;
      reasons.push(reason);
    }
  };

  const text = `${title} ${description}`.toLowerCase();
  const domain = (email.split("@")[1] || "").toLowerCase();

  addRule(
    freeEmailDomains.includes(domain),
    20,
    "Uses a free email (Gmail/Yahoo etc.) instead of a company email"
  );

  addRule(
    hasAny(text, [
      "registration fee",
      "security deposit",
      "processing fee",
      "training fee",
      "pay to apply",
      "refundable",
      "send money",
    ]),
    30,
    "Asks for money or a fee from the applicant"
  );

  addRule(
    hasAny(text, ["whatsapp", "telegram"]),
    15,
    "Asks you to contact on WhatsApp/Telegram"
  );

  addRule(
    hasAny(text, ["no interview", "direct joining", "guaranteed job", "100% placement"]),
    15,
    "Promises a job without a proper interview"
  );

  addRule(
    hasAny(text, ["urgent", "limited seats", "apply immediately", "hurry", "last chance"]),
    10,
    "Creates false urgency to rush you"
  );

  addRule(
    Number(salary) > 100000 && hasAny(text, ["no experience", "freshers", "any qualification"]),
    15,
    "Very high salary for a job needing no experience"
  );

  addRule(
    description.trim().length < 50,
    10,
    "Job description is too short and vague"
  );

  addRule(
    title.includes("!!!") || description.includes("!!!"),
    5,
    "Uses too many exclamation marks"
  );

  score = Math.min(score, 100);

  let verdict = "Likely Genuine";
  if (score >= 60) verdict = "Likely Fake";
  else if (score >= 30) verdict = "Suspicious";

  return { score, verdict, reasons };
};

module.exports = detectJob;