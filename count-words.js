async function countWords() {

  const res = await fetch('https://a-parser.com', {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  });
  const html = await res.text();


  let text = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[#\w]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const words = text.toLowerCase().match(/\b[\w\u0400-\u04FF-]+\b/g) || [];
  const longWords = words.filter(w => w.length > 3);

 
  const freq = {};
  longWords.forEach(w => freq[w] = (freq[w] || 0) + 1);

  
  const top20 = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word, count]) => ({ word, count }));


  const result = {
    url: 'https://a-parser.com',
    totalWords: words.length,
    wordsLongerThan3: longWords.length,
    uniqueLongWords: longWords.length === new Set(longWords).size ? longWords.length : Object.keys(freq).length,
    top20Words: top20,
    examples: longWords.slice(0, 50)
  };

  fs.writeFileSync('word-stats.json', JSON.stringify(result, null, 2), 'utf-8');

  console.log(`Готово! Слов длиннее 3 символов: ${result.wordsLongerThan3}`);
  console.log('→ Всё сохранено в word-stats.json');
}

import fs from 'fs';
countWords().catch(err => console.error('Ошибка:', err));