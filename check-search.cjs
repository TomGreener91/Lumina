const fs = require('fs');
const text = fs.readFileSync('data/search-index.ts', 'utf-8');
const searchIndex = eval(text.replace('export const searchIndex = ', ''));
const missing = searchIndex.filter(s => typeof s.content !== 'string');
console.log('Missing content:', missing);
