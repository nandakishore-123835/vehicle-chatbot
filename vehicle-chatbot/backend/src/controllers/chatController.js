const issuesData = require('../../data/dataset.json');

// Common English stop words
const stopWords = new Set([
  "i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you", "your", "yours",
  "yourself", "yourselves", "he", "him", "his", "himself", "she", "her", "hers",
  "herself", "it", "its", "itself", "they", "them", "their", "theirs", "themselves",
  "what", "which", "who", "whom", "this", "that", "these", "those", "am", "is", "are",
  "was", "were", "be", "been", "being", "have", "has", "had", "having", "do", "does",
  "did", "doing", "a", "an", "the", "and", "but", "if", "or", "because", "as", "until",
  "while", "of", "at", "by", "for", "with", "about", "against", "between", "into",
  "through", "during", "before", "after", "above", "below", "to", "from", "up", "down",
  "in", "out", "on", "off", "over", "under", "again", "further", "then", "once", "here",
  "there", "when", "where", "why", "how", "all", "any", "both", "each", "few", "more",
  "most", "other", "some", "such", "no", "nor", "not", "only", "own", "same", "so",
  "than", "too", "very", "s", "t", "can", "will", "just", "don", "should", "now"
]);

const getDiagnosis = (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: 'Question is required.' });
  }

  const lowerCaseQuestion = question.toLowerCase();

  // Simple keyword matching logic
  const foundIssue = issuesData.find(item => {
    // Create keywords from the issue description
    const keywords = item.issue.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(' ');
    return keywords.some(keyword =>
      keyword.length > 2 &&
      !stopWords.has(keyword) &&
      lowerCaseQuestion.includes(keyword)
    );
  });

  if (foundIssue) {
    res.json({
      issue: foundIssue.issue,
      reasons: foundIssue.reasons
    });
  } else {
    res.status(404).json({
      issue: "Sorry, I couldn't identify the issue.",
      reasons: ["Please try rephrasing your question with more specific details."]
    });
  }
};

module.exports = { getDiagnosis };