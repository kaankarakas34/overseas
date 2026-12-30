import { splitLinks } from './healthTourismSeoPage.mjs';

const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const rich = text => splitLinks(text).map(part => part.href ? `<a href="${part.href}">${esc(part.text)}</a>` : esc(part.text)).join('');

/** ServiceSections.tsx ile aynı metnin, JavaScript çalıştırmayan botlar için statik HTML'i. */
export function serviceSectionsHtml(content) {
  const contents = content.sections.length > 3 ? `<nav aria-label="İçindekiler"><ul>${content.sections.map(s => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join('')}</ul></nav>\n` : '';
  return contents + content.sections.map(s => `<section id="${s.id}"><h2>${esc(s.title)}</h2>${[
    ...s.text.map(text => `<p>${rich(text)}</p>`),
    s.image && `<img src="/images/${s.image}-1200.webp" alt="${esc(s.alt)}" loading="lazy">`,
    s.table && `<table>${s.table.caption ? `<caption>${esc(s.table.caption)}</caption>` : ''}<thead><tr>${s.table.head.map(cell => `<th scope="col">${esc(cell)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(row => `<tr>${row.map(cell => `<td>${rich(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
    s.steps && `<ol>${s.steps.map(([title, text]) => `<li><h3>${esc(title)}</h3><p>${rich(text)}</p></li>`).join('')}</ol>`,
    s.sources && `<ul>${s.sources.map(([label, url]) => `<li><a href="${esc(url)}" rel="noopener">${esc(label)}</a></li>`).join('')}</ul>`,
  ].filter(Boolean).join('')}</section>`).join('\n');
}
