window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.MathUtils = {
  validateEquation(a, operator, b, result) {
    let calculated;
    switch (operator) {
      case '+':
        calculated = a + b;
        break;
      case '-':
      case '−':
        calculated = a - b;
        break;
      case '*':
      case '×':
        calculated = a * b;
        break;
      case '/':
      case '÷':
        if (b === 0) return false;
        calculated = a / b;
        break;
      default:
        return false;
    }
    return Math.abs(calculated - result) < 1e-9;
  },

  /**
   * Solves single-operation unknown number equations.
   * pattern:
   * - 'x+a=b' or 'a+x=b' -> b - a
   * - 'x-a=b' -> b + a
   * - 'a-x=b' -> a - b
   * - 'x*a=b' or 'a*x=b' -> b / a
   * - 'x/a=b' -> b * a
   * - 'a/x=b' -> a / b
   */
  solveUnknown(a, operator, result, unknownPosition = 'left') {
    switch (operator) {
      case '+':
        return result - a;
      case '-':
      case '−':
        return unknownPosition === 'left' ? result + a : a - result;
      case '*':
      case '×':
        if (a === 0) return null;
        return result / a;
      case '/':
      case '÷':
        if (unknownPosition === 'left') {
          return result * a;
        }
        if (result === 0) return null;
        return a / result;
      default:
        return null;
    }
  },

  /**
   * Safe recursive-descent arithmetic expression evaluator (no eval).
   * Supports +, -, *, /, (, ) and Unicode ×, ÷, −.
   */
  evaluateExpression(exprStr, vars = {}) {
    if (typeof exprStr === 'number') return exprStr;
    let s = String(exprStr)
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-');

    Object.keys(vars).forEach((k) => {
      const re = new RegExp(`\\b${k}\\b`, 'g');
      s = s.replace(re, String(vars[k]));
    });

    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }
      if (/[0-9.]/.test(ch)) {
        let numStr = '';
        while (i < s.length && /[0-9.]/.test(s[i])) {
          numStr += s[i++];
        }
        tokens.push({ type: 'num', value: Number(numStr) });
        continue;
      }
      if ('+-*/()'.includes(ch)) {
        tokens.push({ type: 'op', value: ch });
        i++;
        continue;
      }
      return null;
    }

    let pos = 0;
    function peek() { return tokens[pos]; }
    function consume() { return tokens[pos++]; }

    function parseExpr() {
      let left = parseTerm();
      if (left === null) return null;
      while (peek() && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const right = parseTerm();
        if (right === null) return null;
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }

    function parseTerm() {
      let left = parseFactor();
      if (left === null) return null;
      while (peek() && (peek().value === '*' || peek().value === '/')) {
        const op = consume().value;
        const right = parseFactor();
        if (right === null) return null;
        if (op === '/' && right === 0) return null;
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }

    function parseFactor() {
      const tok = peek();
      if (!tok) return null;
      if (tok.value === '(') {
        consume();
        const val = parseExpr();
        if (!peek() || peek().value !== ')') return null;
        consume();
        return val;
      }
      if (tok.value === '-') {
        consume();
        const val = parseFactor();
        return val === null ? null : -val;
      }
      if (tok.type === 'num') {
        consume();
        return tok.value;
      }
      return null;
    }

    const res = parseExpr();
    if (pos !== tokens.length) return null;
    return res;
  },

  compareValues(leftVal, rightVal) {
    if (leftVal === rightVal) return '=';
    return leftVal > rightVal ? '>' : '<';
  }
};
