export const verdictClass = (verdict) => {
  if (verdict === "Likely Fake") return "fake";
  if (verdict === "Suspicious") return "suspicious";
  return "genuine";
};