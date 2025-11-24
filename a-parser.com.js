import fs from 'fs';
import { load } from 'cheerio';

const URL = 'https://a-parser.com/docs/parsers';

async function main() {
 
  const res = await fetch(URL, {
    headers: { 'User-Agent': 'Mozilla/5.0' }
  });
  const html = await res.text();
  const $ = load(html);

  const parsers = [];
  const alreadyHave = new Set(); 
  $('table').each((_, table) => {
    $(table).find('tr').each((i, row) => {
      if (i === 0) return; 

      const cols = $(row).find('td');
      if (cols.length < 2) return;

      let name = cols.eq(0).text().trim();
      let desc = cols.eq(1).text().trim();

      name = name.replace(/^\d+\.\s*/, '').trim();
      desc = desc.replace(/\s+/g, ' ').trim();

      if (name.includes('::') && desc && !alreadyHave.has(name)) {
        alreadyHave.add(name);
        parsers.push({ name, description: desc });
      }
    });
  });

  // сортируем по алфавиту
  parsers.sort((a, b) => a.name.localeCompare(b.name));

  console.log(`\nГотово! Нашёл ${parsers.length} парсеров\n`);
  console.table(parsers.map(p => ({ Название: p.name, Описание: p.description })));

  fs.writeFileSync('a-parser_parsers.json', JSON.stringify(parsers, null, 2));
  console.log('→ сохранено в a-parser_parsers.json');
}

main().catch(err => console.error('Ошибка:', err.message));