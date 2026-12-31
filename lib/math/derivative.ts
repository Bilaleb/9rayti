import {
  normalizeExpression,
  type AngleMode,
} from "./evaluator";

export type Expr =
  | { type: "num"; value: number }
  | { type: "var"; name: "x" }
  | { type: "const"; name: "pi" | "e" | "tau" }
  | { type: "add"; args: Expr[] }
  | { type: "neg"; arg: Expr }
  | { type: "mul"; args: Expr[] }
  | { type: "div"; num: Expr; den: Expr }
  | { type: "pow"; base: Expr; exp: Expr }
  | { type: "fn"; name: string; args: Expr[] };

type Token =
  | { type: "num"; value: number }
  | { type: "id"; value: string }
  | { type: "op"; value: string }
  | { type: "lparen" }
  | { type: "rparen" }
  | { type: "comma" }
  | { type: "end" };

const CONSTANTS = new Set(["pi", "e", "tau"]);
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
      if (
        (text[j] === "e" || text[j] === "E") &&
        /[0-9+\-]/.test(text[j + 1] ?? "")
      ) {
        j++;
        if (text[j] === "+" || text[j] === "-") j++;
        while (j < text.length && /[0-9]/.test(text[j])) j++;
      }
      const raw = text.slice(i, j);
      const value = Number(raw);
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

function num(value: number): Expr {
  return { type: "num", value };
}

function isZero(expr: Expr): boolean {
  return expr.type === "num" && Math.abs(expr.value) < 1e-12;
}

function isOne(expr: Expr): boolean {
  return expr.type === "num" && Math.abs(expr.value - 1) < 1e-12;
}

function isNum(expr: Expr, value?: number): boolean {
  if (expr.type !== "num") return false;
  return value === undefined || Math.abs(expr.value - value) < 1e-12;
}

function sameExpr(a: Expr, b: Expr): boolean {
  if (a.type !== b.type) return false;
  switch (a.type) {
    case "num":
      return Math.abs(a.value - (b as typeof a).value) < 1e-12;
    case "var":
    case "const":
      return a.name === (b as typeof a).name;
    case "neg":
      return sameExpr(a.arg, (b as typeof a).arg);
    case "add":
    case "mul":
    case "fn": {
      const other = b as typeof a;
      if (a.type === "fn" && "name" in other && a.name !== other.name) return false;
      if (a.args.length !== other.args.length) return false;
      return a.args.every((arg, i) => sameExpr(arg, other.args[i]));
    }
    case "div": {
      const other = b as typeof a;
      return sameExpr(a.num, other.num) && sameExpr(a.den, other.den);
    }
    case "pow": {
      const other = b as typeof a;
      return sameExpr(a.base, other.base) && sameExpr(a.exp, other.exp);
    }
  }
}

function mulRaw(args: Expr[]): Expr {
  if (args.length === 0) return num(1);
  if (args.length === 1) return args[0];
  return { type: "mul", args };
}

function neg(expr: Expr): Expr {
  if (expr.type === "num") return num(-expr.value);
  if (expr.type === "neg") return expr.arg;
  if (expr.type === "mul" && expr.args[0]?.type === "num") {
    const rest = expr.args.slice(1);
    const flipped = num(-expr.args[0].value);
    if (isOne(flipped)) return rest.length === 1 ? rest[0] : mulExpr(...rest);
    return mulExpr(flipped, ...rest);
  }
  return { type: "neg", arg: expr };
}

function addExpr(...items: Expr[]): Expr {
  const terms: Expr[] = [];
  let constant = 0;
  for (const item of items) {
    if (item.type === "add") {
      for (const nested of item.args) {
        if (nested.type === "num") constant += nested.value;
        else terms.push(nested);
      }
    } else if (item.type === "num") {
      constant += item.value;
    } else {
      terms.push(item);
    }
  }
  if (Math.abs(constant) > 1e-12) terms.push(num(Number(constant.toPrecision(12))));
  if (terms.length === 0) return num(0);
  if (terms.length === 1) return terms[0];
  return { type: "add", args: terms };
}

function subExpr(a: Expr, b: Expr): Expr {
  return addExpr(a, neg(b));
}

function mulExpr(...items: Expr[]): Expr {
  const factors: Expr[] = [];
  for (const item of items) {
    if (item.type === "mul") factors.push(...item.args);
    else factors.push(item);
  }

  // Cancel simple products such as (1 / x) * x.
  for (let i = 0; i < factors.length; i++) {
    const factor = factors[i];
    if (factor.type !== "div") continue;
    for (let j = 0; j < factors.length; j++) {
      if (i === j) continue;
      if (!sameExpr(factors[j], factor.den)) continue;
      const next = [...factors];
      if (i > j) {
        next.splice(i, 1);
        next.splice(j, 1, factor.num);
      } else {
        next.splice(j, 1);
        next.splice(i, 1, factor.num);
      }
      return mulExpr(...next);
    }
  }

  let numeric = 1;
  const rest: Expr[] = [];
  for (const factor of factors) {
    if (factor.type === "num") numeric *= factor.value;
    else if (!isOne(factor)) rest.push(factor);
  }
  if (Math.abs(numeric) < 1e-12) return num(0);
  if (Math.abs(numeric - 1) < 1e-12) {
    if (rest.length === 0) return num(1);
    return mulRaw(rest);
  }
  if (Math.abs(numeric + 1) < 1e-12) {
    const positive = rest.length === 0 ? num(1) : mulRaw(rest);
    return neg(positive);
  }
  return mulRaw([num(Number(numeric.toPrecision(12))), ...rest]);
}

function divExpr(numerator: Expr, denominator: Expr): Expr {
  if (isZero(numerator)) return num(0);
  if (isOne(denominator)) return numerator;
  if (numerator.type === "num" && denominator.type === "num" && Math.abs(denominator.value) > 1e-12) {
    return num(numerator.value / denominator.value);
  }
  return { type: "div", num: numerator, den: denominator };
}

function powExpr(base: Expr, exp: Expr): Expr {
  if (isZero(exp)) return num(1);
  if (isOne(exp)) return base;
  if (isNum(base, 1)) return num(1);
  if (base.type === "num" && exp.type === "num") {
    const value = Math.pow(base.value, exp.value);
    if (Number.isFinite(value)) return num(value);
  }
  return { type: "pow", base, exp };
}

function fnExpr(name: string, args: Expr[]): Expr {
  return { type: "fn", name, args };
}

function constExpr(name: "pi" | "e" | "tau"): Expr {
  return { type: "const", name };
}

class Parser {
  private tokens: Token[];
  private pos = 0;

  constructor(source: string) {
    this.tokens = tokenize(source);
  }

  private peek(): Token {
    return this.tokens[this.pos];
  }

  private next(): Token {
    return this.tokens[this.pos++];
  }

  private startsFactor(token: Token): boolean {
    return token.type === "num" || token.type === "id" || token.type === "lparen";
  }

  parse(): Expr {
    const expr = this.parseExpression();
    if (this.peek().type !== "end") throw new Error("Expression invalide");
    return expr;
  }

  private parseExpression(): Expr {
    let left = this.parseTerm();
    while (
      this.peek().type === "op" &&
      ((this.peek() as { value: string }).value === "+" ||
        (this.peek() as { value: string }).value === "-")
    ) {
      const op = (this.next() as { value: string }).value;
      const right = this.parseTerm();
      left = op === "+" ? addExpr(left, right) : addExpr(left, neg(right));
    }
    return left;
  }

  private parseTerm(): Expr {
    let left = this.parseUnary();
    for (;;) {
      const token = this.peek();
      if (token.type === "op" && (token.value === "*" || token.value === "/")) {
        this.next();
        const right = this.parseUnary();
        left = token.value === "*" ? mulExpr(left, right) : divExpr(left, right);
        continue;
      }
      if (this.startsFactor(token)) {
        const right = this.parseUnary();
        left = mulExpr(left, right);
        continue;
      }
      break;
    }
    return left;
  }

  private parseUnary(): Expr {
    const token = this.peek();
    if (token.type === "op" && (token.value === "+" || token.value === "-")) {
      this.next();
      const inner = this.parseUnary();
      return token.value === "-" ? neg(inner) : inner;
    }
    return this.parsePower();
  }

  private parsePower(): Expr {
    const base = this.parsePostfix();
    if (this.peek().type === "op" && (this.peek() as { value: string }).value === "^") {
      this.next();
      const exponent = this.parseUnary();
      return powExpr(base, exponent);
    }
    return base;
  }

  private parsePostfix(): Expr {
    let value = this.parsePrimary();
    while (this.peek().type === "op" && (this.peek() as { value: string }).value === "!") {
      this.next();
      value = fnExpr("factorial", [value]);
    }
    return value;
  }

  private parsePrimary(): Expr {
    const token = this.next();
    if (token.type === "num") return num(token.value);
    if (token.type === "id") {
      const name = token.value;
      if (name === "x") return { type: "var", name: "x" };
      if (CONSTANTS.has(name)) return constExpr(name as "pi" | "e" | "tau");
      if (FUNCTIONS.has(name)) {
        if (this.peek().type !== "lparen") {
          throw new Error(`Fonction ${name} sans parenthèse`);
        }
        this.next();
        const args: Expr[] = [];
        if (this.peek().type !== "rparen") {
          args.push(this.parseExpression());
          while (this.peek().type === "comma") {
            this.next();
            args.push(this.parseExpression());
          }
        }
        if (this.peek().type !== "rparen") {
          throw new Error("Parenthèse fermante manquante");
        }
        this.next();
        if (name === "pow" && args.length === 2) return powExpr(args[0], args[1]);
        return fnExpr(name, args);
      }
      throw new Error(`Inconnu : ${name}`);
    }
    if (token.type === "lparen") {
      const inner = this.parseExpression();
      if (this.peek().type !== "rparen") {
        throw new Error("Parenthèse fermante manquante");
      }
      this.next();
      return inner;
    }
    throw new Error("Expression incomplète");
  }
}

export function containsX(expr: Expr): boolean {
  switch (expr.type) {
    case "var":
      return true;
    case "num":
    case "const":
      return false;
    case "neg":
      return containsX(expr.arg);
    case "add":
    case "mul":
    case "fn":
      return expr.args.some(containsX);
    case "div":
      return containsX(expr.num) || containsX(expr.den);
    case "pow":
      return containsX(expr.base) || containsX(expr.exp);
  }
}

function evalConst(expr: Expr, mode: AngleMode): number | null {
  if (containsX(expr)) return null;
  switch (expr.type) {
    case "num":
      return expr.value;
    case "const":
      return expr.name === "pi" ? Math.PI : expr.name === "e" ? Math.E : Math.PI * 2;
    case "neg": {
      const value = evalConst(expr.arg, mode);
      return value === null ? null : -value;
    }
    case "add": {
      let total = 0;
      for (const arg of expr.args) {
        const value = evalConst(arg, mode);
        if (value === null) return null;
        total += value;
      }
      return total;
    }
    case "mul": {
      let total = 1;
      for (const arg of expr.args) {
        const value = evalConst(arg, mode);
        if (value === null) return null;
        total *= value;
      }
      return total;
    }
    case "div": {
      const a = evalConst(expr.num, mode);
      const b = evalConst(expr.den, mode);
      if (a === null || b === null || Math.abs(b) < 1e-15) return null;
      return a / b;
    }
    case "pow": {
      const a = evalConst(expr.base, mode);
      const b = evalConst(expr.exp, mode);
      if (a === null || b === null) return null;
      const value = Math.pow(a, b);
      return Number.isFinite(value) ? value : null;
    }
    case "fn": {
      if (expr.args.length !== 1) return null;
      const value = evalConst(expr.args[0], mode);
      if (value === null) return null;
      const toRad = mode === "deg" ? (value * Math.PI) / 180 : value;
      let out: number;
      switch (expr.name) {
        case "sin": out = Math.sin(toRad); break;
        case "cos": out = Math.cos(toRad); break;
        case "tan": out = Math.tan(toRad); break;
        case "ln": out = Math.log(value); break;
        case "log":
        case "log10": out = Math.log10(value); break;
        case "log2": out = Math.log2(value); break;
        case "sqrt": out = Math.sqrt(value); break;
        case "cbrt": out = Math.cbrt(value); break;
        case "exp": out = Math.exp(value); break;
        case "abs": out = Math.abs(value); break;
        case "sinh": out = Math.sinh(value); break;
        case "cosh": out = Math.cosh(value); break;
        case "tanh": out = Math.tanh(value); break;
        default: return null;
      }
      return Number.isFinite(out) ? out : null;
    }
  }
  return null;
}

function derivative(expr: Expr, mode: AngleMode): Expr | null {
  if (!containsX(expr)) return num(0);
  switch (expr.type) {
    case "num":
    case "const":
      return num(0);
    case "var":
      return num(1);
    case "neg": {
      const d = derivative(expr.arg, mode);
      return d ? neg(d) : null;
    }
    case "add": {
      const parts: Expr[] = [];
      for (const arg of expr.args) {
        const d = derivative(arg, mode);
        if (!d) return null;
        parts.push(d);
      }
      return addExpr(...parts);
    }
    case "mul": {
      const terms: Expr[] = [];
      for (let i = 0; i < expr.args.length; i++) {
        const d = derivative(expr.args[i], mode);
        if (!d) return null;
        if (isZero(d)) continue;
        const others = expr.args.filter((_, index) => index !== i);
        terms.push(mulExpr(d, ...others));
      }
      return terms.length ? addExpr(...terms) : num(0);
    }
    case "div": {
      const du = derivative(expr.num, mode);
      const dv = derivative(expr.den, mode);
      if (!du || !dv) return null;
      const numerator = subExpr(mulExpr(du, expr.den), mulExpr(expr.num, dv));
      return divExpr(numerator, powExpr(expr.den, num(2)));
    }
    case "pow": {
      const du = derivative(expr.base, mode);
      const dv = derivative(expr.exp, mode);
      if (!du || !dv) return null;
      const constantExp = evalConst(expr.exp, mode);
      if (constantExp !== null) {
        if (Math.abs(constantExp) < 1e-12) return num(0);
        return mulExpr(
          num(constantExp),
          powExpr(expr.base, num(constantExp - 1)),
          du
        );
      }
      if (expr.base.type === "const" && expr.base.name === "e") {
        return mulExpr(expr, dv);
      }
      if (isZero(dv)) {
        return mulExpr(expr, expr.exp, divExpr(du, expr.base));
      }
      return mulExpr(
        expr,
        addExpr(
          mulExpr(dv, fnExpr("ln", [expr.base])),
          mulExpr(expr.exp, divExpr(du, expr.base))
        )
      );
    }
    case "fn": {
      const name = expr.name;
      if (name === "pow" && expr.args.length === 2) {
        return derivative({ type: "pow", base: expr.args[0], exp: expr.args[1] }, mode);
      }
      if (expr.args.length !== 1) return null;
      const u = expr.args[0];
      const du = derivative(u, mode);
      if (!du) return null;

      const trigFactor =
        mode === "deg" ? divExpr(constExpr("pi"), num(180)) : num(1);
      const inverseFactor =
        mode === "deg" ? divExpr(num(180), constExpr("pi")) : num(1);

      switch (name) {
        case "sin":
          return mulExpr(trigFactor, fnExpr("cos", [u]), du);
        case "cos":
          return mulExpr(neg(trigFactor), fnExpr("sin", [u]), du);
        case "tan":
          return divExpr(
            mulExpr(trigFactor, du),
            powExpr(fnExpr("cos", [u]), num(2))
          );
        case "asin":
          return divExpr(
            mulExpr(inverseFactor, du),
            fnExpr("sqrt", [subExpr(num(1), powExpr(u, num(2)))])
          );
        case "acos":
          return neg(
            divExpr(
              mulExpr(inverseFactor, du),
              fnExpr("sqrt", [subExpr(num(1), powExpr(u, num(2)))])
            )
          );
        case "atan":
          return divExpr(
            mulExpr(inverseFactor, du),
            addExpr(num(1), powExpr(u, num(2)))
          );
        case "sinh":
          return mulExpr(fnExpr("cosh", [u]), du);
        case "cosh":
          return mulExpr(fnExpr("sinh", [u]), du);
        case "tanh":
          return divExpr(du, powExpr(fnExpr("cosh", [u]), num(2)));
        case "ln":
          return divExpr(du, u);
        case "log":
        case "log10":
          return divExpr(du, mulExpr(u, fnExpr("ln", [num(10)])));
        case "log2":
          return divExpr(du, mulExpr(u, fnExpr("ln", [num(2)])));
        case "sqrt":
          return divExpr(du, mulExpr(num(2), fnExpr("sqrt", [u])));
        case "cbrt":
          return divExpr(
            du,
            mulExpr(num(3), powExpr(fnExpr("cbrt", [u]), num(2)))
          );
        case "exp":
          return mulExpr(fnExpr("exp", [u]), du);
        case "abs":
          return mulExpr(fnExpr("sign", [u]), du);
        case "floor":
        case "ceil":
        case "round":
        case "sign":
        case "min":
        case "max":
        case "mod":
        case "factorial":
          return null;
        default:
          return null;
      }
    }
  }
  return null;
}

function precedence(expr: Expr): number {
  switch (expr.type) {
    case "add":
      return 1;
    case "mul":
    case "div":
      return 2;
    case "neg":
      return 3;
    case "pow":
      return 4;
    case "num":
      return expr.value < 0 ? 3 : 5;
    case "var":
    case "const":
    case "fn":
      return 5;
  }
}

function formatNumber(value: number): string {
  if (Math.abs(value) < 1e-12) return "0";
  const rounded = Number(value.toPrecision(12));
  return String(rounded);
}

function formatExpr(expr: Expr, parentPrecedence = 0): string {
  const prec = precedence(expr);
  let out: string;
  switch (expr.type) {
    case "num":
      out = formatNumber(expr.value);
      break;
    case "var":
      out = expr.name;
      break;
    case "const":
      out = expr.name;
      break;
    case "neg":
      out = `-${formatExpr(expr.arg, 4)}`;
      break;
    case "fn":
      out = `${expr.name}(${expr.args.map((arg) => formatExpr(arg)).join(", ")})`;
      break;
    case "pow":
      out = `${formatExpr(expr.base, 5)}^${formatExpr(expr.exp, 4)}`;
      break;
    case "div":
      out = `${formatExpr(expr.num, 2)}/${formatExpr(expr.den, 4)}`;
      break;
    case "mul":
      out = expr.args.map((factor) => formatExpr(factor, 2)).join("*");
      break;
    case "add": {
      const parts: string[] = [];
      expr.args.forEach((term, index) => {
        const negative =
          term.type === "neg" ||
          (term.type === "num" && term.value < 0);
        const positive =
          term.type === "neg"
            ? term.arg
            : term.type === "num" && term.value < 0
              ? num(-term.value)
              : null;
        if (negative && positive) {
          const value = formatExpr(positive, 3);
          if (index === 0) parts.push(`-${value}`);
          else parts.push(` - ${value}`);
        } else {
          const value = formatExpr(term, 2);
          if (index === 0) parts.push(value);
          else parts.push(` + ${value}`);
        }
      });
      out = parts.join("");
      break;
    }
  }
  return prec < parentPrecedence ? `(${out})` : out;
}

/** Parse an expression into the shared AST used by the derivative and domain solvers. */
export function parseExpressionAst(source: string): Expr | null {
  try {
    return new Parser(source).parse();
  } catch {
    return null;
  }
}

/** Evaluate an x-free sub-expression of the AST as a constant. */
export function evaluateConstantAst(expr: Expr, mode: AngleMode): number | null {
  return evalConst(expr, mode);
}

/**
 * Symbolic derivative of a function of x, using the same expression syntax as
 * the calculator. Returns null for expressions that are not differentiable or
 * use unsupported piecewise functions such as floor/ceil/round.
 */
export function differentiateExpression(
  source: string,
  mode: AngleMode = "rad"
): string | null {
  try {
    const expr = new Parser(source).parse();
    const derived = derivative(expr, mode);
    if (!derived) return null;
    return formatExpr(derived);
  } catch {
    return null;
  }
}
