export type AngleMode = "deg" | "rad";

export type CompiledExpression = {
  /** Evaluate f(x). Returns NaN when the expression is out of its domain. */
  evaluate: (x: number) => number;
  /** Evaluate f(x) without converting overflow to NaN. */
  evaluateRaw: (x: number) => number;
};

const FUNCTIONS = new Set([
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "sinh",
  "cosh",
  "tanh",
  "ln",
  "log",
  "log10",
  "log2",
  "sqrt",
  "cbrt",
  "abs",
  "exp",
  "floor",
  "ceil",
  "round",
  "sign",
  "min",
  "max",
  "pow",
  "mod",
]);

export function normalizeExpression(source: string): string {
  return source
    .replace(/π/g, "pi")
    .replace(/√/g, "sqrt")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/\*\*/g, "^")
    .replace(/,/g, ".");
}

type Token =
  | { type: "num"; value: number }
  | { type: "id"; value: string }
  | { type: "op"; value: string }
  | { type: "lparen" }
  | { type: "rparen" }
  | { type: "comma" }
  | { type: "end" };

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  const text = normalizeExpression(source);
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let j = i;
      while (j < text.length && /[0-9.]/.test(text[j])) j++;
      // scientific notation: 1e-3
      if (
        (text[j] === "e" || text[j] === "E") &&
        /[0-9+\-]/.test(text[j + 1] ?? "")
      ) {
        j++;
        if (text[j] === "+" || text[j] === "-") j++;
        while (j < text.length && /[0-9]/.test(text[j])) j++;
      }
      const raw = text.slice(i, j);
      const value = Number(raw.replace(",", "."));
      if (!Number.isFinite(value)) throw new Error("Nombre invalide");
      tokens.push({ type: "num", value });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      let j = i;
      while (j < text.length && /[a-zA-Z0-9_]/.test(text[j])) j++;
      tokens.push({ type: "id", value: text.slice(i, j).toLowerCase() });
      i = j;
      continue;
    }
    if (ch === "(") {
      tokens.push({ type: "lparen" });
      i++;
      continue;
    }
    if (ch === ")") {
      tokens.push({ type: "rparen" });
      i++;
      continue;
    }
    if (ch === ",") {
      tokens.push({ type: "comma" });
      i++;
      continue;
    }
    if ("+-*/^!".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      i++;
      continue;
    }
    throw new Error(`Symbole non reconnu : ${ch}`);
  }
  tokens.push({ type: "end" });
  return tokens;
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  let out = 1;
  for (let i = 2; i <= n; i++) out *= i;
  return out;
}

export function compileExpression(
  source: string,
  mode: AngleMode = "rad"
): CompiledExpression {
  const tokens = tokenize(source);
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];
  const toRad = (v: number) => (mode === "deg" ? (v * Math.PI) / 180 : v);
  const fromRad = (v: number) => (mode === "deg" ? (v * 180) / Math.PI : v);

  function parseExpression(): (x: number) => number {
    let left = parseTerm();
    while (peek().type === "op" && (peek() as { value: string }).value.match(/[+-]/)) {
      const op = (next() as { value: string }).value;
      const right = parseTerm();
      const a = left;
      left = op === "+" ? (x) => a(x) + right(x) : (x) => a(x) - right(x);
    }
    return left;
  }

  function startsFactor(token: Token): boolean {
    return token.type === "num" || token.type === "id" || token.type === "lparen";
  }

  function parseTerm(): (x: number) => number {
    let left = parseUnary();
    for (;;) {
      const token = peek();
      if (token.type === "op" && (token.value === "*" || token.value === "/")) {
        next();
        const right = parseUnary();
        const a = left;
        left = token.value === "*" ? (x) => a(x) * right(x) : (x) => a(x) / right(x);
        continue;
      }
      // Implicit multiplication: 2x, 3(x+1), x sin(x).
      if (startsFactor(token)) {
        const right = parseUnary();
        const a = left;
        left = (x) => a(x) * right(x);
        continue;
      }
      break;
    }
    return left;
  }

  function parseUnary(): (x: number) => number {
    const token = peek();
    if (token.type === "op" && (token.value === "+" || token.value === "-")) {
      next();
      const inner = parseUnary();
      return token.value === "-" ? (x) => -inner(x) : inner;
    }
    return parsePower();
  }

  function parsePower(): (x: number) => number {
    const base = parsePostfix();
    if (peek().type === "op" && (peek() as { value: string }).value === "^") {
      next();
      const exponent = parseUnary();
      return (x) => Math.pow(base(x), exponent(x));
    }
    return base;
  }

  function parsePostfix(): (x: number) => number {
    let value = parsePrimary();
    while (peek().type === "op" && (peek() as { value: string }).value === "!") {
      next();
      const inner = value;
      value = (x) => factorial(inner(x));
    }
    return value;
  }

  function parsePrimary(): (x: number) => number {
    const token = next();
    if (token.type === "num") {
      const value = token.value;
      return () => value;
    }
    if (token.type === "id") {
      const name = token.value;
      if (name === "x") return (x) => x;
      if (name === "pi") return () => Math.PI;
      if (name === "e") return () => Math.E;
      if (name === "tau") return () => Math.PI * 2;
      if (FUNCTIONS.has(name)) {
        if (peek().type !== "lparen") throw new Error(`Fonction ${name} sans parenthèse`);
        next();
        const args: ((x: number) => number)[] = [];
        if (peek().type !== "rparen") {
          args.push(parseExpression());
          while (peek().type === "comma") {
            next();
            args.push(parseExpression());
          }
        }
        if (peek().type !== "rparen") throw new Error("Parenthèse fermante manquante");
        next();
        const need = (n: number) => {
          if (args.length !== n) throw new Error(`${name} attend ${n} argument(s)`);
        };
        switch (name) {
          case "sin": need(1); return (x) => Math.sin(toRad(args[0](x)));
          case "cos": need(1); return (x) => Math.cos(toRad(args[0](x)));
          case "tan": need(1); return (x) => Math.tan(toRad(args[0](x)));
          case "asin": need(1); return (x) => fromRad(Math.asin(args[0](x)));
          case "acos": need(1); return (x) => fromRad(Math.acos(args[0](x)));
          case "atan": need(1); return (x) => fromRad(Math.atan(args[0](x)));
          case "sinh": need(1); return (x) => Math.sinh(args[0](x));
          case "cosh": need(1); return (x) => Math.cosh(args[0](x));
          case "tanh": need(1); return (x) => Math.tanh(args[0](x));
          case "ln": need(1); return (x) => Math.log(args[0](x));
          case "log":
          case "log10": need(1); return (x) => Math.log10(args[0](x));
          case "log2": need(1); return (x) => Math.log2(args[0](x));
          case "sqrt": need(1); return (x) => Math.sqrt(args[0](x));
          case "cbrt": need(1); return (x) => Math.cbrt(args[0](x));
          case "abs": need(1); return (x) => Math.abs(args[0](x));
          case "exp": need(1); return (x) => Math.exp(args[0](x));
          case "floor": need(1); return (x) => Math.floor(args[0](x));
          case "ceil": need(1); return (x) => Math.ceil(args[0](x));
          case "round": need(1); return (x) => Math.round(args[0](x));
          case "sign": need(1); return (x) => Math.sign(args[0](x));
          case "min": return (x) => Math.min(...args.map((a) => a(x)));
          case "max": return (x) => Math.max(...args.map((a) => a(x)));
          case "pow": need(2); return (x) => Math.pow(args[0](x), args[1](x));
          case "mod": need(2); return (x) => args[0](x) % args[1](x);
        }
      }
      throw new Error(`Inconnu : ${name}`);
    }
    if (token.type === "lparen") {
      const inner = parseExpression();
      if (peek().type !== "rparen") throw new Error("Parenthèse fermante manquante");
      next();
      return inner;
    }
    throw new Error("Expression incomplète");
  }

  const fn = parseExpression();
  if (peek().type !== "end") throw new Error("Expression invalide");
  const evaluateRaw = (x: number) => {
    try {
      return fn(x);
    } catch {
      return NaN;
    }
  };
  return {
    evaluate: (x) => {
      const y = evaluateRaw(x);
      return Number.isFinite(y) ? y : NaN;
    },
    evaluateRaw,
  };
}

/** Snap floating point noise to a nearby simple value (0, integer, 10 digits). */
export function cleanNumber(value: number): number {
  if (!Number.isFinite(value)) return value;
  if (Math.abs(value) < 1e-5) return 0;
  const rounded = Math.round(value);
  if (Math.abs(value - rounded) < 1e-4) return rounded;
  return Number(value.toPrecision(10));
}

/** Safe numeral formatting for calculator and analysis output. */
export function formatNumber(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return "—";
  if (Math.abs(value) < 1e-10) return "0";
  if (Math.abs(value) >= 1e6 || Math.abs(value) < 1e-4) {
    return value.toExponential(3).replace("e", " × 10^");
  }
  const rounded = Number(value.toFixed(digits));
  return String(rounded);
}
