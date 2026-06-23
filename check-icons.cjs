const l = require('./node_modules/lucide-react');
const keys = Object.keys(l);
const social = keys.filter(n => {
  const lower = n.toLowerCase();
  return lower.includes('twitter') || lower.includes('facebook') || lower.includes('instagram') || lower.includes('share') || lower.includes('link');
});
console.log(social.join(', '));
