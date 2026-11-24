/* Highlighting runs here so big files never freeze the screen. */
importScripts('lib/hljs.js');

const AUTO_SUBSET = [
  'javascript', 'typescript', 'python', 'java', 'kotlin', 'cpp', 'c', 'csharp', 'go', 'rust', 'php', 'ruby',
  'swift', 'dart', 'bash', 'powershell', 'xml', 'css', 'scss', 'json', 'yaml', 'ini', 'sql', 'markdown',
  'lua', 'perl', 'r', 'dockerfile', 'makefile', 'diff', 'groovy', 'scala'
];

function splitLines(html) {
  const out = [];
  const stack = [];
  const re = /<span class="[^"]*">|<\/span>|\n/g;
  let cur = '';
  let last = 0;
  let m;
  while ((m = re.exec(html))) {
    cur += html.slice(last, m.index);
    last = re.lastIndex;
    const t = m[0];
    if (t === '\n') {
      for (let i = 0; i < stack.length; i++) cur += '</span>';
      out.push(cur);
      cur = stack.join('');
    } else if (t === '</span>') {
      stack.pop();
      cur += t;
    } else {
      stack.push(t);
      cur += t;
    }
  }
  cur += html.slice(last);
  out.push(cur);
  return out;
}

self.onmessage = (e) => {
  const { id, text, lang, auto } = e.data;
  let language = lang;
  let result = null;
  try {
    if (language && hljs.getLanguage(language)) {
      result = hljs.highlight(text, { language, ignoreIllegals: true });
    } else if (auto) {
      const det = hljs.highlightAuto(text.slice(0, 24000), AUTO_SUBSET);
      if (det.language && det.relevance >= 6) {
        language = det.language;
        result = text.length <= 24000 ? det : hljs.highlight(text, { language, ignoreIllegals: true });
      }
    }
  } catch (err) {
    result = null;
  }
  if (!result) {
    self.postMessage({ id, language: null, lines: null });
    return;
  }
  const def = hljs.getLanguage(language);
  self.postMessage({ id, language, name: def ? def.name : language, lines: splitLines(result.value) });
};
