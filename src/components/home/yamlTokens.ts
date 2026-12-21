export type YamlTokenKind = 'plain' | 'key' | 'str' | 'val' | 'com';

export interface YamlToken {
  kind: YamlTokenKind;
  text: string;
}

const KEY_LINE = /^(\s*(?:-\s+)?)([A-Za-z_][\w.]*:)(.*)$/;
const QUOTED = /"[^"]*"|'[^']*'/g;

function tokenizeFlow(value: string): YamlToken[] {
  const tokens: YamlToken[] = [];
  let last = 0;
  for (const m of value.matchAll(QUOTED)) {
    if (m.index > last) tokens.push({ kind: 'plain', text: value.slice(last, m.index) });
    tokens.push({ kind: 'str', text: m[0] });
    last = m.index + m[0].length;
  }
  if (last < value.length) tokens.push({ kind: 'plain', text: value.slice(last) });
  return tokens;
}

/** Split one YAML line into colour classes: key, quoted string, bare value, comment. */
export function tokenizeYamlLine(line: string): YamlToken[] {
  const trimmed = line.trimStart();
  if (trimmed.startsWith('#')) {
    const indent = line.slice(0, line.length - trimmed.length);
    return indent ? [{ kind: 'plain', text: indent }, { kind: 'com', text: trimmed }] : [{ kind: 'com', text: trimmed }];
  }
  const m = KEY_LINE.exec(line);
  if (!m) return line ? [{ kind: 'plain', text: line }] : [];
  const [, prefix = '', key = '', rest = ''] = m;
  const tokens: YamlToken[] = [];
  if (prefix) tokens.push({ kind: 'plain', text: prefix });
  tokens.push({ kind: 'key', text: key });
  const value = rest.trimStart();
  if (!value) return tokens;
  tokens.push({ kind: 'plain', text: rest.slice(0, rest.length - value.length) });
  if (value.startsWith('[')) tokens.push(...tokenizeFlow(value));
  else if (value.startsWith('"') || value.startsWith("'")) tokens.push({ kind: 'str', text: value });
  else tokens.push({ kind: 'val', text: value });
  return tokens;
}

export function tokenizeYaml(code: string): YamlToken[][] {
  return code.split('\n').map(tokenizeYamlLine);
}
