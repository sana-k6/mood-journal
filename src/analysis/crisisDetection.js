const CRISIS_PATTERNS = [
  /\bsuicid(e|al)\b/i,
  /\bkill(ing)?\s+myself\b/i,
  /\bend(ing)?\s+(my\s+)?life\b/i,
  /\bhurt(ing)?\s+myself\b/i,
  /\bself[\s-]?harm(ing)?\b/i,
  /\bcutting\s+myself\b/i,
  /\boverdos(e|ing)\b/i,
  /\bwant(ed)?\s+to\s+die\b/i,
  /\bno\s+reason\s+to\s+(live|go\s+on)\b/i,
  /\bhospital(ized)?\b/i,
  /\ber\s+visit\b/i,
  /\bcan'?t\s+go\s+on\b/i,
];

export function checkCrisisKeywords(entryText) {
  return CRISIS_PATTERNS.some((pattern) => pattern.test(entryText));
}