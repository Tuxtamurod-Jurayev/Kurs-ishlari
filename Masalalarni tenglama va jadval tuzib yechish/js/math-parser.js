/**
 * Safe Mathematical Expression Parser (NO eval() — TZ Section 22.4)
 * Supports: numbers, variable 'x', +, -, *, ×, /, ÷, parentheses ( )
 */

export function normalizeExpression(expr) {
  return String(expr || '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '')
    .toLowerCase();
}

export function tokenize(expr) {
  const norm = normalizeExpression(expr);
  const tokens = [];
  let i = 0;

  while (i < norm.length) {
    const ch = norm[i];
    if (/\d|\./.test(ch)) {
      let numStr = '';
      while (i < norm.length && /\d|\./.test(norm[i])) {
        numStr += norm[i++];
      }
      const val = Number(numStr);
      if (!Number.isFinite(val)) throw new Error('Noto‘g‘ri son formati');
      tokens.push({ type: 'num', value: val });
      continue;
    }
    if (ch === 'x') {
      tokens.push({ type: 'var', value: 'x' });
      i++;
      continue;
    }
    if ('+-*/()'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }
    throw new Error(`Ruxsat etilmagan belgi: ${ch}`);
  }
  return tokens;
}

export function evaluateExpression(expr, xValue = 0) {
  const tokens = tokenize(expr);
  let pos = 0;

  function peek() {
    return tokens[pos];
  }

  function consume() {
    return tokens[pos++];
  }

  function parseExpr() {
    let left = parseTerm();
    while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm() {
    let left = parseFactor();
    while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parseFactor();
      if (op === '/') {
        if (right === 0) throw new Error('Nolga bo‘lish mumkin emas');
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parseFactor() {
    const tok = peek();
    if (!tok) throw new Error('Ifoda tugallanmagan');

    if (tok.type === 'op' && tok.value === '-') {
      consume();
      return -parseFactor();
    }
    if (tok.type === 'op' && tok.value === '+') {
      consume();
      return parseFactor();
    }
    if (tok.type === 'op' && tok.value === '(') {
      consume();
      const val = parseExpr();
      if (!peek() || peek().value !== ')') throw new Error('Yopuvchi qavs yetishmayapti');
      consume();
      return val;
    }
    if (tok.type === 'num') {
      consume();
      return tok.value;
    }
    if (tok.type === 'var') {
      consume();
      return xValue;
    }
    throw new Error('Kutilmagan belgi');
  }

  if (tokens.length === 0) throw new Error('Bo‘sh ifoda');
  const result = parseExpr();
  if (pos !== tokens.length) throw new Error('Ifoda sintaksisi xato');
  return result;
}

export function verifyEquation(equationStr, xValue) {
  const parts = String(equationStr).split('=');
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) {
    return { valid: false, reason: 'Tenglamada bitta "=" belgisi va ikki tomon bo‘lishi kerak.' };
  }
  try {
    const left = evaluateExpression(parts[0], xValue);
    const right = evaluateExpression(parts[1], xValue);
    const ok = Math.abs(left - right) < 1e-6;
    return { valid: ok, left, right };
  } catch (err) {
    return { valid: false, reason: err.message };
  }
}
