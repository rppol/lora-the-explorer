# Generics and Type Parameters

---

## 1. Concept Overview

A type parameter is a **placeholder the checker resolves separately at every call site**. It is not
a runtime value, it has no representation after emit, and it does not exist inside the function
body as anything you can inspect. What it buys is a **relationship**: `<T>(xs: T[]) => T` says the
element type going in is the type coming out, and the checker enforces that for every caller
without either side naming a concrete type.

Generics are where TypeScript inference stops being invisible. Up to module 3 the checker mostly
narrowed types you had already written. Here it **manufactures** them: it walks the arguments at a
call site, collects candidate types for each parameter, ranks the candidates, picks one, and checks
it against the constraint. Four separate things can go wrong in that pipeline, and each has a
distinct fix:

| Symptom | Where in the pipeline | Fix |
|---------|----------------------|-----|
| Inferred `string` where you wanted `"a" \| "b"` | Candidate widening | `extends string` on the parameter |
| Inferred `string[]` where you wanted a tuple | Candidate widening, array form | `const` type parameter `[5.0]` |
| One argument poisoning another's inference | Two competing inference sites | `NoInfer<T>` `[5.4]` |
| `unknown`, or the default, with no error | Nothing to infer from | Stop inferring from the return position |

The target is **TypeScript 7.1** (2026-12-17, on the native Go compiler from 7.0). The native Go checker re-implemented inference
without changing its rules, so the rules here hold on `tsc6` as well. The error texts are those of
7.x, and some differ on `tsc6`. This module assumes
assignability and literal widening from
`../structural_typing_and_assignability/structural_typing_and_assignability.md` and narrowing from
`../unions_narrowing_and_exhaustiveness/unions_narrowing_and_exhaustiveness.md`. `infer`,
conditional types and mapped types are **module 5**,
`../conditional_and_mapped_types/conditional_and_mapped_types.md` — named here, taught there.

---

## 2. Intuition

> A type parameter is a **hole with a rule attached**. The caller fills it, the constraint says what
> fits, and the signature says where the same fill has to appear more than once.

**Mental model.** A generic signature is a wiring diagram, not a type. `<T>(x: T) => T[]` wires the
argument socket to the return socket. Every call plugs one concrete type into the hole and the whole
diagram resolves. A type parameter that appears in only **one** socket is wired to nothing — which
is the source of most over-engineered generics in real code.

**Why it matters.** The difference between `any[]` and `T[]` is the difference between a function
that compiles and a function that keeps a promise. And the difference between `<T>` and
`<T extends string>` is the difference between `string` and `"GET" | "POST"` at every call site —
the same signature, two very different APIs.

**Key insight.** Inference is a **search over candidates, not a lookup**. When two arguments suggest
different types for one parameter, the checker looks for one candidate that the others fit: an
`Animal` and a `Dog` give `Animal`. Literals of the same kind join into a union that is wider than
either: `"a"` and `"b"` give `"a" | "b"`. With `"a"` and `1` there is no such type, so it takes the
first and reports the other argument. Understanding which positions produce candidates is the whole skill.

---

## 3. Core Principles

1. **A type parameter is resolved per call site.** Two calls to the same function instantiate it
   with two unrelated types, and neither is visible at runtime.
2. **A constraint bounds the parameter; an annotation replaces it.** `T extends string` keeps the
   caller's exact type and requires it to be a string; `x: string` throws the exact type away.
3. **Candidates come from argument positions.** A parameter appearing only in the return type has no
   candidate, falls to its default or `unknown`, and should not have been a type parameter at all.
4. **Literal candidates widen unless the constraint admits literals or `T` alone is the return
   type.** This one rule explains most "why is it `string`?" questions.
5. **Contextual typing flows the other way.** A callback's parameters are typed *from* the signature
   the callback is passed into, after the enclosing parameters have been fixed.
6. **Overloads resolve top to bottom, first match wins**, and the implementation signature is not
   part of the callable surface.
7. **Method parameters are bivariant; standalone function-typed properties are contravariant** under
   `strictFunctionTypes`. That asymmetry is deliberate, not an oversight.
8. **Mutable generic containers are unsound when treated covariantly** — `Dog[]` is assignable to
   `Animal[]`, and the compiler will then let you push a `Cat` into it.

---

## 4. Types / Architectures / Strategies

### 4.1 Constraint forms

| Form | Means | Typical use |
|------|-------|-------------|
| `<T>` | Anything, including `unknown` | Pure pass-through containers |
| `<T extends string>` | Any string type, literals preserved | Route names, event tags, enum-ish keys |
| `<T extends object>` | Any non-primitive | Object utilities |
| `<K extends keyof T>` | A key of another parameter | `pick`, `get`, `orderBy` |
| `<T extends { id: string }>` | A shape | Anything requiring a field |
| `<T = Record<string, never>>` | A default, used when nothing is supplied | Optional config slots |
| `<const T extends readonly string[]>` `[5.0]` | Infer literally, keep the tuple | Route tables, option lists |

```ts
function get<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const u = { id: "u_1", age: 31 };
const a = get(u, "age");    // number — K inferred as "age", so T[K] is number
// get(u, "nope");          // Argument of type '"nope"' is not assignable to parameter
//                          // of type '"age" | "id"'. (2345)
```

### 4.2 Where a default is applied

A default `<T = X>` fires only when the parameter is **neither supplied explicitly nor inferable**.
Supply one argument that produces a candidate and the default is ignored entirely. The default is
also checked against the constraint at the declaration: `<T extends string = number>` reports
`Type 'number' does not satisfy the constraint 'string'. (2344)` on the declaration line, before any
caller exists.

---

## 5. Architecture Diagrams

### The inference pipeline at one call site

```mermaid
flowchart LR
    classDef src  fill:#2c313a,stroke:#61afef,color:#abb2bf
    classDef step fill:#2c313a,stroke:#c678dd,color:#abb2bf
    classDef ok   fill:#2c313a,stroke:#98c379,color:#abb2bf
    classDef bad  fill:#2c313a,stroke:#e06c75,color:#abb2bf
    site(["call site"]) --> gather("collect candidates<br/>from each argument")
    gather --> widen("rank, then<br/>widen literals<br/>unless the constraint<br/>admits them")
    widen --> check("check against<br/>the constraint")
    check --> fixed(["parameter fixed,<br/>callbacks typed next"])
    check --> err(["error 2345 or<br/>error 2344"])
    class site src
    class gather,widen,check step
    class fixed ok
    class err bad
```

Plain values are read first, wherever they stand in the argument list. The parameter is **fixed
before** callback bodies are contextually typed.

### Why a literal widened

```mermaid
flowchart LR
    classDef src  fill:#2c313a,stroke:#61afef,color:#abb2bf
    classDef step fill:#2c313a,stroke:#c678dd,color:#abb2bf
    classDef ok   fill:#2c313a,stroke:#98c379,color:#abb2bf
    classDef note fill:#2c313a,stroke:#e5c07b,color:#abb2bf
    lit(["argument of<br/>literal type red"]) --> q("does the constraint<br/>admit literal types?")
    q --> yes("extends string") --> keep(["stays red"])
    q --> no("bare T, nested in<br/>the return type") --> wide(["widens to string"])
    q --> arr("array argument,<br/>const modifier") --> tup(["stays a<br/>readonly tuple"])
    class lit src
    class q,yes,no,arr step
    class keep,tup ok
    class wide note
```

### What `NoInfer` blocks

```mermaid
flowchart LR
    classDef src  fill:#2c313a,stroke:#61afef,color:#abb2bf
    classDef step fill:#2c313a,stroke:#c678dd,color:#abb2bf
    classDef ok   fill:#2c313a,stroke:#98c379,color:#abb2bf
    classDef bad  fill:#2c313a,stroke:#e06c75,color:#abb2bf
    a1(["arg 1: colors array"]) --> pool("candidate pool for C")
    a2(["arg 2: defaultColor"]) --> pool
    pool --> union(["C becomes<br/>red or yellow or blue"]) --> silent(["no error,<br/>blue accepted"])
    a2 -.-> block("NoInfer wraps<br/>the second position")
    block --> only(["C from arg 1 only"]) --> caught(["error 2345 on blue"])
    class a1,a2 src
    class pool,block step
    class only,caught ok
    class union,silent bad
```

Without the block, the argument you wanted **checked** instead **defines** the parameter, so nothing
can ever be wrong.

### Overload resolution order

```mermaid
flowchart LR
    classDef src  fill:#2c313a,stroke:#61afef,color:#abb2bf
    classDef step fill:#2c313a,stroke:#c678dd,color:#abb2bf
    classDef ok   fill:#2c313a,stroke:#98c379,color:#abb2bf
    classDef bad  fill:#2c313a,stroke:#e06c75,color:#abb2bf
    call(["call with<br/>the argument list"]) --> o1("overload 1<br/>assignable?")
    o1 --> hit1(["use it, stop"])
    o1 --> o2("overload 2<br/>assignable?")
    o2 --> hit2(["use it, stop"])
    o2 --> o3("no more<br/>declarations")
    o3 --> fail(["error 2769:<br/>No overload matches this call"])
    impl(["implementation<br/>signature"]) -.-> hidden(["never callable<br/>from outside"])
    class call,impl src
    class o1,o2,o3 step
    class hit1,hit2 ok
    class fail,hidden bad
```

### Variance by position

```mermaid
flowchart LR
    classDef src  fill:#2c313a,stroke:#61afef,color:#abb2bf
    classDef step fill:#2c313a,stroke:#c678dd,color:#abb2bf
    classDef ok   fill:#2c313a,stroke:#98c379,color:#abb2bf
    classDef note fill:#2c313a,stroke:#e5c07b,color:#abb2bf
    classDef bad  fill:#2c313a,stroke:#e06c75,color:#abb2bf
    p(["where does T<br/>appear?"]) --> out("output only:<br/>a getter, a return") --> co(["covariant:<br/>Dog fits Animal"])
    p --> inp("input only:<br/>a function<br/>property param") --> contra(["contravariant:<br/>Animal fits Dog"])
    p --> both("both input<br/>and output") --> inv(["invariant:<br/>exact match only"])
    p --> meth("a method<br/>parameter") --> bi(["bivariant:<br/>either direction"])
    class p src
    class out,inp,both,meth step
    class co,contra ok
    class inv note
    class bi bad
```

`bi` is red because it is the one **unsound** cell: it is kept because `Array` and the DOM
declarations depend on it, not because it is safe.

### Should this even be a generic?

```mermaid
flowchart LR
    classDef src  fill:#2c313a,stroke:#61afef,color:#abb2bf
    classDef step fill:#2c313a,stroke:#c678dd,color:#abb2bf
    classDef ok   fill:#2c313a,stroke:#98c379,color:#abb2bf
    classDef bad  fill:#2c313a,stroke:#e06c75,color:#abb2bf
    q(["proposed<br/>type parameter"]) --> n("how many times does<br/>it appear in the signature?")
    n --> one("once") --> del(["delete it, use<br/>the constraint"])
    n --> onlyret("only in the<br/>return type") --> cast(["it is an assertion<br/>in disguise"])
    n --> two("twice or more,<br/>linking two positions") --> keep(["a real relationship,<br/>keep it"])
    class q src
    class n,one,onlyret,two step
    class keep ok
    class cast bad
    class del step
```

---

## 6. How It Works — Detailed Mechanics

### 6.1 A parameter on the type versus a parameter on a method

```ts
class TypedEmitter<Events extends Record<string, unknown>> {
  private handlers = new Map<keyof Events, Array<(p: never) => void>>();

  on<K extends keyof Events>(event: K, fn: (payload: Events[K]) => void): this {
    this.handlers.set(event, [...(this.handlers.get(event) ?? []), fn as (p: never) => void]);
    return this;
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]): void {
    for (const fn of this.handlers.get(event) ?? []) (fn as (p: Events[K]) => void)(payload);
  }
}

const bus = new TypedEmitter<{ login: { userId: string }; tick: number }>();
bus.on("login", p => p.userId.trim());   // p: { userId: string } — K fixed to "login"
bus.on("tick", p => p.toFixed(1));       // p: number — K fixed to "tick" on this call
// bus.emit("tick", "now");
// Argument of type 'string' is not assignable to parameter of type 'number'. (2345)
```

`Events` belongs on the **class**: every method shares it, and one emitter serves one event map.
`K` belongs on the **method**: each `on` call selects a different event. Putting `K` on the class
would force `new TypedEmitter<Map, "login">()` and give you one emitter per event. The rule is
mechanical — a parameter that varies per call goes on the member that varies.

### 6.2 Constraining versus annotating

```ts
function routeA(path: string): string { return path; }
function routeB<T extends string>(path: T): T { return path; }
function routeC<T>(path: T): { path: T } { return { path }; }

const a = routeA("/users");    // string  — the annotation discarded the literal
const b = routeB("/users");    // "/users" — the constraint admits literals, so it is kept
const c = routeC("/users");    // { path: string }: unconstrained and nested, so it widened

function requireId<T extends { id: string }>(x: T): T { return x; }
requireId({ id: "u_1", email: "a@b.c" }).email;   // string — the extra property survives
// A plain `(x: { id: string })` returns exactly that shape, so the same read reports
// Property 'email' does not exist on type '{ id: string; }'. (2339)
```

The distinction is not stylistic. `routeA` and `routeB` accept exactly the same arguments; they
differ entirely in what the **caller** gets back. A constraint is a *filter* on the caller's type;
an annotation is a *replacement* for it. Reach for `extends` whenever the return type, or any later
parameter, depends on what the caller actually passed.

### 6.3 Inference sites, priority, and the return position

```ts
declare function merge<T>(a: T, b: T): T;
const m1 = merge({ id: "x" }, { id: "y" });          // { id: string }
const m2 = merge("a", 1);
// Argument of type '1' is not assignable to parameter of type '"a"'. (2345)
// No candidate fits both, so the first one wins and the second argument is checked against it.

declare function pipe<A, B>(v: A, f: (a: A) => B): B;
const n = pipe(7, x => x.toFixed(2));                // A = number fixed first, x: number, B = string

declare function make<T>(): T;                        // T appears only in the return
const bad = make();                                   // unknown — nothing produced a candidate
const worse = make<{ id: string }>();                 // typed by fiat: an `as` with extra syntax
```

The checker collects a candidate from **each argument position** and, where several disagree, prefers
the one from the highest-priority site — a plain argument outranks a candidate inferred from a
return type, which outranks a default. In `merge("a", 1)`, the first argument fixes `T` and the second
is merely checked against it, so the error names `"a"` rather than reporting a union.

Contextual typing runs **after** the enclosing parameters are fixed, which is why `pipe(7, x => …)`
gives `x: number` with no annotation: `A` was already `number` when the arrow body was checked.
The order of a value and a callback does not matter, because the checker skips an arrow with untyped
parameters until it has read the plain values. Between two such arrows the order does matter: they
are read left to right. Put the callback that produces a type before the callback that uses it.

### 6.4 Why an inference widens to `string`

```ts
declare function tag<T>(v: T): { tag: T };
declare function tagC<T extends string>(v: T): { tag: T };
declare function same<T>(v: T): T;

const w1 = tag("GET");                 // { tag: string }
const w2 = tagC("GET");                // { tag: "GET" }
const w3 = tag("GET" as const);        // { tag: "GET" }, as const at the call site
const w4 = same(["a", "b"]);           // string[], the array widens too

const method = "GET";                  // "GET" — a const binding keeps the literal
let mutable = "GET";                   // string — a let binding widens immediately
const w5 = tag(method);                // { tag: string }, the call widens it anyway

const w6 = same("GET");                // "GET", T alone is the return type
let w7 = same("GET");                  // string, the let widens it
```

The rule: when a candidate for a type parameter is a **fresh literal type**, the checker widens it
to its base primitive *unless* the parameter's constraint could contain a literal — `extends string`,
`extends string | number`, `extends keyof T`. A bare `<T>` cannot, so `"GET"` becomes `string`. One
exception: when `T` alone is the return type, as in `same`, the literal is kept and only a `let`
widens it. `w5` is the line that surprises people: the *variable* holds `"GET"`, and the inference
still widens, because `const method = "GET"` without `as const` holds a literal that may widen.
Adding `extends string` to `tag` keeps `"GET"` in `w1` and `w5` and costs nothing.

### 6.5 `const` type parameters `[5.0]`

```ts
// Before: every caller had to remember `as const`
declare function routesOld<T extends readonly string[]>(paths: T): T;
const r1 = routesOld(["/a", "/b"]);                  // string[] — the tuple is gone
const r2 = routesOld(["/a", "/b"] as const);         // readonly ["/a", "/b"]

// After [5.0]: the modifier moves the burden into the declaration
declare function routes<const T extends readonly string[]>(paths: T): T;
const r3 = routes(["/a", "/b"]);                     // readonly ["/a", "/b"] — no as const
type Route = (typeof r3)[number];                    // "/a" | "/b"

declare function opts<const T>(o: T): T;
const o1 = opts({ mode: "fast", retries: 3 });       // { readonly mode: "fast"; readonly retries: 3 }
```

`const` on a type parameter means "infer this argument as if the caller had written `as const`". It
affects **only the inference at the call site**: pass a variable already typed `string[]` and you get
`string[]` back, because there is no literal left to preserve. The constraint decides about
`readonly`: `const T extends string[]` infers the mutable tuple `["/a", "/b"]`, and it rejects a
caller who passes a `readonly` array (`4104`). Write `readonly string[]` to accept both.

### 6.6 `NoInfer<T>` `[5.4]`

```ts
declare function streetLight<C extends string>(colors: C[], fallback: C): C;
streetLight(["red", "yellow", "green"], "blue");
// No error. C infers "red" | "yellow" | "green" | "blue" — the fallback defined the palette.

declare function light<C extends string>(colors: C[], fallback: NoInfer<C>): C;
light(["red", "yellow", "green"], "blue");
// Argument of type '"blue"' is not assignable to parameter of type
// '"green" | "red" | "yellow"'. (2345)
```

`NoInfer<T>` marks a position as **non-inferential**: the argument there is still type-checked, but
it contributes no candidate. Before 5.4 the workaround was a second parameter defaulted to the first
(`<C extends string, D extends C = C>`), which worked, leaked an extra parameter into the signature,
and broke as soon as anyone supplied type arguments explicitly. Use `NoInfer` on any parameter whose
job is to be *validated against* another parameter — defaults, fallbacks, initial values, a subset
of a key list. It is a `lib` type with no runtime footprint.

### 6.7 Overload resolution

```ts
function parse(input: string): string[];
function parse(input: string, limit: number): string[];
function parse(input: Buffer): string[];
function parse(input: string | Buffer, limit?: number): string[] {   // implementation
  const s = typeof input === "string" ? input : input.toString("utf8");
  return s.split(",", limit);
}

parse("a,b", 2);                 // overload 2 — overload 1 failed on arity, so the search continued

declare const src: string | Buffer;
parse(src);
// No overload matches this call.
//   The last overload gave the following error.
//     Argument of type 'string | Buffer<ArrayBufferLike>' is not assignable to parameter of type
//     'Buffer<ArrayBufferLike>'. (2769)

// FIX for the union caller: one signature with a union parameter
function parseUnion(input: string | Buffer, limit?: number): string[] { return []; }
```

Three rules cover almost every overload question. **Order matters** — the checker tries declarations
top to bottom and stops at the first whose parameters accept the argument list, so a wider signature
placed above a narrower one shadows it permanently. **The implementation signature is not callable**;
it exists only to be compatible with the declarations above it, and a mismatch reports
`This overload signature is not compatible with its implementation signature. (2394)`. And **each
overload is tested against the whole argument type**, never against its constituents — which is the
union trap above: a `string | Buffer` matches neither the `string` overload nor the `Buffer` one,
even though every possible runtime value matches one of them.

Prefer a **union parameter** when the argument types vary but the return type does not, a **generic**
when the return type depends on the argument, and an overload set only for the genuinely irregular
case — differing arity, or a return type that changes discontinuously like `createElement("a")`
returning `HTMLAnchorElement`.

### 6.8 Variance, and the two deliberate holes

```ts
class Animal { name = ""; }
class Dog extends Animal { bark() {} }
class Cat extends Animal { meow() {} }

// Covariance on a read-only view is sound
declare const dogsRO: readonly Dog[];
const animalsRO: readonly Animal[] = dogsRO;     // fine — nothing can be written

// Contravariance: a handler for every Animal can stand in for a handler of Dogs
type Handler<T> = { handle: (x: T) => void };    // property syntax: contravariant in T
const anyHandler: Handler<Animal> = { handle: a => console.log(a.name) };
const dogHandler: Handler<Dog> = anyHandler;     // fine — Animal accepts every Dog
// const wrong: Handler<Animal> = { handle: (d: Dog) => d.bark() };
// Type '(d: Dog) => void' is not assignable to type '(x: Animal) => void'.
//   Types of parameters 'd' and 'x' are incompatible.
//     Type 'Animal' is not assignable to type 'Dog'. (2322)

// Method syntax is BIVARIANT — the same wrong assignment compiles
interface MethodHandler<T> { handle(x: T): void; }
const alsoWrong: MethodHandler<Animal> = { handle: (d: Dog) => d.bark() };   // no error at all
```

Both holes are choices. **Method bivariance** exists because `Array<T>` declares `push(item: T)`,
`indexOf(item: T)` and `forEach(cb: (v: T) => void)` as methods; making those contravariant would
make `Array` invariant, and `Dog[]` would stop being assignable to `Animal[]` — breaking a very
large fraction of existing code and every DOM event-handler map. `strictFunctionTypes` therefore
applies contravariance **only to function-type positions written as properties**, never to method
declarations, and that exemption is permanent by design.

The second hole is **mutable-container covariance**: `Dog[]` is assignable to `Animal[]`, so a
function taking `Animal[]` may push a `Cat` into your `Dog[]` with no `any`, no `as` and no error.
Pitfall 1 in section 10 shows the crash that follows.

Optional variance annotations `[4.7]` let you state the intended variance instead of letting the
checker derive it:

```ts
interface Producer<out T> { get(): T; }
interface Consumer<in T> { set: (v: T) => void; }
interface Box<in out T> { get(): T; set: (v: T) => void; }
// interface Wrong<out T> { set: (v: T) => void; }
// Type 'Wrong<sub-T>' is not assignable to type 'Wrong<super-T>' as implied by variance
// annotation. (2636)
```

They introduce **no new behaviour**. Their two real jobs are documenting intent and cutting checker
work: without them the checker infers variance structurally for every generic type, which on deep
generic hierarchies is measurable — see
`../the_typescript_compiler_and_type_performance/the_typescript_compiler_and_type_performance.md`.
A wrong annotation is an error, so they also act as an assertion about your own API.

---

## 7. Real-World Examples

### A fluent builder that survives subclassing

```ts
class Query {
  protected parts: string[] = [];
  where(clause: string): this { this.parts.push(`WHERE ${clause}`); return this; }
  build(): string { return this.parts.join(" "); }
}

class PagedQuery extends Query {
  limit(n: number): this { this.parts.push(`LIMIT ${n}`); return this; }
}

new PagedQuery().where("age > 18").limit(50).build();   // PagedQuery throughout

// Declaring `where(clause: string): Query` instead breaks the chain at the first call:
// Property 'limit' does not exist on type 'Query'. (2339)
```

`this` is a **polymorphic type parameter the compiler supplies for free** — it is implicitly bound to
the receiver's type at each call site. It is the right tool exactly when the return value is the
receiver; a hand-rolled `<Self extends Query>` parameter is strictly worse because the caller can
supply the wrong `Self`.

### A `pick` whose result names its keys

```ts
function pick<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> {
  const out = {} as Pick<T, K>;
  for (const k of keys) out[k] = obj[k];
  return out;
}

const user = { id: "u_1", email: "a@b.c", passwordHash: "...", createdAt: 1767225600 };
const safe = pick(user, ["id", "email"]);    // { id: string; email: string } — 2 keys, not 4
// pick(user, ["id", "passwordHash2"]);
// Type '"passwordHash2"' is not assignable to type '"createdAt" | "email" | "id" | "passwordHash"'.
// Did you mean '"passwordHash"'? (2820)
```

Two parameters, three positions between them: `T` links the object to the result, `K` links the key
list to the result's keys. That is a real relationship, so both parameters earn their place. The
`Pick` mapped type itself belongs to
`../conditional_and_mapped_types/conditional_and_mapped_types.md`.

---

## 8. Tradeoffs

| Signature style | Caller keeps their exact type | Inference cost | Fails when |
|-----------------|-------------------------------|----------------|------------|
| `x: string` | No, widened to `string` | None | You need the literal back |
| `<T extends string>(x: T)` | Yes | One candidate, one constraint check | Never — this is the default choice |
| `<T>(x: T)` | Only when `T` alone is the return type, else literals widen | One candidate | You wanted `"a" \| "b"` |
| `<const T extends readonly string[]>` `[5.0]` | Yes, tuple and all | Slightly higher, per call | The caller passes a pre-widened variable |
| `<T>(): T` | Not applicable — caller asserts | None | Always. It is `as` in disguise |

| Dispatch mechanism | Reads well | Union argument | Return depends on argument | Cost |
|--------------------|-----------|----------------|----------------------------|------|
| Union parameter | Yes | Works | No | Cheapest |
| Generic | Yes | Works | Yes | One instantiation per call |
| Overload set | Only in the `.d.ts` | **Fails with 2769** | Yes, discontinuously | N signatures to keep in sync |
| Conditional return type | Rarely | Works | Yes | Highest — see module 5 |

---

## 9. When to Use / When NOT to Use

**Reach for a type parameter when:**

- It appears in **two or more** positions and links them — argument to return, key to value, object
  to result. That link is the entire product.
- The caller's exact type must survive the call: `extends string` for tags and routes, `const T` for
  option tables and route lists.
- A container holds values it never inspects — a cache, a queue, an event map, a `Result`.

**Reach for an overload set when** arity differs between forms, or the return type changes
discontinuously with a literal argument. **Reach for a union parameter** in every other multi-shape
case, because a union caller works and an overload set does not.

**Do NOT use a generic when:**

- The parameter appears **once**. `function log<T>(x: T): void` is `function log(x: unknown): void`
  with extra characters, and `<T extends string>(s: T): number` is `(s: string): number`.
- It appears **only in the return type**. There is nothing to infer from, so the caller is asserting;
  parse the value instead, per
  `../runtime_validation_and_parse_dont_validate/runtime_validation_and_parse_dont_validate.md`.
- You are reaching for a fourth or fifth parameter to keep types flowing, or the generic defers a
  decision nobody will make. Past three parameters, split the function or take an object argument;
  instantiation cost and error-message length both grow with the count.

---

## 10. Common Pitfalls

### Pitfall 1: covariant mutable containers (BROKEN → FIX)

```ts
// BROKEN — no `any`, no `as`, no error, and it throws at runtime
function labelAll(items: Animal[]): void { items.push(new Cat()); }
const kennel: Dog[] = [new Dog(), new Dog()];
labelAll(kennel);            // Dog[] is assignable to Animal[] — arrays are covariant
kennel[2].bark();            // TypeError: kennel[2].bark is not a function

// FIX — take `readonly` when you only read; the covariance is then sound
function labelAllFixed(items: readonly Animal[]): void {
  for (const a of items) console.log(a.name);
  // items.push(new Cat());
  // Property 'push' does not exist on type 'readonly Animal[]'. (2339)
}
labelAllFixed(kennel);       // still accepts Dog[], and now cannot corrupt it
```

`readonly T[]` is covariant **and** sound, because the unsoundness lives entirely in the write side.
Annotating every read-only array parameter as `readonly` costs one keyword and removes the whole
class of bug. `Array<Dog>` to `Array<Animal>` stays allowed for compatibility, so the discipline has
to come from your own signatures.

### Pitfall 2: the fallback that defines the set (BROKEN → FIX)

```ts
// BROKEN — the value being validated is also an inference site, so nothing is ever invalid
function withDefault<T extends string>(allowed: readonly T[], fallback: T): T {
  return allowed.includes(fallback) ? fallback : allowed[0]!;
}
const chosen = withDefault(["light", "dark"], "sephia");   // compiles: T is "light" | "dark" | "sephia"

// FIX — block the second inference site
function withDefaultFixed<T extends string>(allowed: readonly T[], fallback: NoInfer<T>): T {
  return allowed.includes(fallback) ? fallback : allowed[0]!;
}
// withDefaultFixed(["light", "dark"], "sephia");
// Argument of type '"sephia"' is not assignable to parameter of type '"dark" | "light"'. (2345)
```

The typo ships. Every argument position is an inference site by default, so a parameter meant to be
*checked against* a set silently *joins* the set. Any signature with the shape "a collection plus one
member of it" needs `NoInfer` on the member.

<!-- clip the-fallback-joins-its-own-allowlist -->

### Pitfall 3: the callback typed before its input

```ts
// BROKEN: `use` is read before `make`, so B has no candidate yet
declare function runBad<B>(use: (b: B) => void, make: (n: number) => B): void;
// runBad(b => b.toFixed(1), n => n * 2);
// 'b' is of type 'unknown'. (18046)

// FIX: put the callback that produces B first
declare function run<B>(make: (n: number) => B, use: (b: B) => void): void;
run(n => n * 2, b => b.toFixed(1));          // b: number
```

The checker reads plain values first and then the arrows with untyped parameters, left to right. So
a value may stand after its callback, and only the order between two such callbacks matters.
`reduce` with `[]` fails for a different reason: `[]` gives `never[]` as the accumulator. Name the
type, as in `reduce<number[]>(fn, [])`.

---

## 11. Technologies & Tools

| Tool | Role | Relevance to generics |
|------|------|----------------------|
| TypeScript | The compiler and checker (7.1, native Go binary) | Owns inference, variance and overload resolution |
| tsc6 | The 6.0 binary shipped as `@typescript/typescript6` | The 6.0 Compiler API that ts-morph and typescript-eslint load by default |
| typescript-eslint | Type-aware linting (8.77.0) | `no-unnecessary-type-parameters` finds single-use parameters |
| Vitest | Test runner exposing `expectTypeOf` | Asserts an inferred instantiation is what you expected |
| tsd | Type-level assertion runner | `expectType` on a published generic signature |
| ts-morph | Compiler-API wrapper for codemods | Rewriting overload sets to union parameters at scale |
| Zod | Runtime schema parsing | Supplies the parser a return-only type parameter was faking |
| tRPC | End-to-end typed RPC | A production-scale study in inference across a boundary |

**Compiler options that change generics:** `strictFunctionTypes` (contravariant function-property
parameters), `noImplicitAny` (reports a callback parameter that nothing types as 7006), `strict` (turns
both on). Neither variance annotations nor `const` type parameters have a flag — they are syntax.

---

## 12. Interview Questions with Answers

**Q: Why did my inference produce `string` when I passed the literal `"GET"`?**
**Short:** An unconstrained type parameter widens a fresh literal to its base primitive, unless the type parameter alone is the return type.

`declare function tag<T>(v: T): { tag: T }; tag("GET")` gives `{ tag: string }`. It happens even for
`const method = "GET"` passed as a variable. A function that returns plain `T` keeps `"GET"`, and
then a `let` widens it. Add `extends string` and the literal survives in both; for arrays use a
`const` type parameter `[5.0]`. Reaching for `as const` at every call site treats the symptom, not
the signature.

**Q: Why are method parameters bivariant when function-typed properties are contravariant?**
**Short:** Method parameters keep an unsound bidirectional rule on purpose, because making them contravariant would turn `Array` invariant and break the DOM declarations.

`{ handle: (x: T) => void }` is contravariant under `strictFunctionTypes`, so assigning a
`Dog`-taking handler to a `Handler<Animal>` reports 2322; written as `{ handle(x: T): void }` the
same assignment compiles silently. `Array<T>` declares `push`, `indexOf` and `forEach` as methods, so
contravariance there would stop `Dog[]` being assignable to `Animal[]`. Write callback members as
arrow-typed properties whenever you want the check.

**Q: When should something NOT be a generic?**
**Short:** A type parameter appearing exactly once in a signature links nothing, so it should be deleted and replaced by its constraint.

`function log<T>(x: T): void` is `(x: unknown): void`; `<T extends string>(s: T): number` is
`(s: string): number`. The worst case is a parameter appearing only in the **return** type, which has
no inference site and forces the caller to assert. Count the appearances before adding one, and let
`typescript-eslint`'s `no-unnecessary-type-parameters` find the ones already in the codebase.

**Q: What problem does `NoInfer<T>` `[5.4]` solve?**
**Short:** Blocking one argument position from contributing an inference candidate, so a value meant to be validated against a set cannot silently widen that set.

`streetLight<C extends string>(colors: C[], fallback: C)` called with `(["red","green"], "blue")`
infers `C` as `"red" | "green" | "blue"` and reports nothing. Wrapping the second parameter as
`NoInfer<C>` makes it check-only, producing 2345 on `"blue"`. The pre-5.4 trick, a second parameter
`<C, D extends C = C>`, leaked into the public signature. Use it on defaults and initial values.

**Q: Why does a type parameter that appears only in the return type infer as `unknown`?**
**Short:** Nothing on the call side produces a candidate for it, so the checker falls back to the declared default or to the top type.

`declare function make<T>(): T; make()` gives `unknown`, and `make<User>()` gives whatever the caller
named — the function verified nothing. This is the shape of a mistyped `getJson<T>(url)` helper,
where a bad payload becomes a `TypeError` several frames away. Return `unknown` and narrow, or take a
parser argument so `T` gains a real inference site.

**Q: In what order are overloads resolved, and does declaration order matter?**
**Short:** The checker tries each declaration top to bottom and commits to the first whose parameters accept the argument list, so a wider signature above shadows a narrower one below.

Overload 1 is attempted, then 2, then 3; the search stops at the first success, with no "best match"
scoring. Placing `(x: any): any` first makes every later declaration unreachable. Order specific
signatures before general ones and keep the set small — each one is another thing to keep in sync
with the implementation.

**Q: Why can you not call the implementation signature of an overloaded function?**
**Short:** Only the overload declarations form the callable surface; the implementation signature exists solely to be compatible with them.

Given three declarations and an implementation taking `string | Buffer`, callers see only the three.
That is the point: the implementation is usually wider than any legal call, and exposing it would let
callers pass combinations no overload permits. An implementation that cannot satisfy its declarations
reports `This overload signature is not compatible with its implementation signature. (2394)`.

**Q: Why does passing a `string | Buffer` to a function overloaded on `string` and on `Buffer` fail?**
**Short:** Each overload is tested against the whole argument type rather than against the union's constituents, so a union that spans two overloads matches neither.

The error is 2769, `No overload matches this call`, elaborated with the last overload's failure: the
argument of type `string | Buffer` is not assignable to the parameter of type `Buffer`. There is no
per-constituent dispatch — resolution is a single assignability test per declaration. Replace the
set with one union-parameter signature when the return type is the same for both.

**Q: Why is assigning `Dog[]` to `Animal[]` unsound, and what is the fix?**
**Short:** Arrays are covariant in their element type, so the widened alias accepts a `Cat` push that corrupts the original array with no `any` and no cast anywhere.

`const animals: Animal[] = dogs; animals.push(new Cat());` compiles, and the next `dogs[i].bark()`
throws `is not a function`. Covariance is only sound for a read-only view, so type every array
parameter you do not write to as `readonly Animal[]` — that still accepts `Dog[]` and makes `push`
report 2339. The mutable form stays legal for compatibility, so the discipline is yours.

**Q: What exactly does a `const` type parameter `[5.0]` change?**
**Short:** Adding the const modifier makes the call site infer the argument as if the caller had written `as const`, preserving tuples and literal object members.

`declare function routes<const T extends readonly string[]>(paths: T): T` turns `routes(["/a","/b"])`
into `readonly ["/a", "/b"]` instead of `string[]`. With the constraint `string[]` the result is the
mutable tuple `["/a", "/b"]`, and a `readonly` argument is rejected with 4104. The modifier does
nothing for an argument that was already widened at its own declaration: passing a variable of type
`string[]` yields `string[]`.

**Q: What is the difference between constraining a parameter and annotating it?**
**Short:** Constraining bounds the parameter while keeping the caller's exact type; annotating discards that type and replaces it with the annotation.

`<T extends { id: string }>(x: T): T` returns the caller's object with every extra property intact;
`(x: { id: string })` returns exactly `{ id: string }`, so reading `.email` on the result reports
2339. They accept identical arguments and differ only in what flows out. Constrain whenever the
return type or a later parameter depends on what was actually passed.

**Q: When is a default type parameter actually applied?**
**Short:** A default fills the slot only when no type argument was supplied and no argument produced an inference candidate, and it is itself checked against the constraint.

Supply one argument that yields a candidate and the default is ignored entirely — defaults do not
compete with inference, they replace its absence. `<T extends string = number>` is an error at the
declaration: `Type 'number' does not satisfy the constraint 'string'. (2344)`. Defaults are mostly
useful on generic **types** such as `Result<T, E = Error>`, where there is no argument to infer from.

**Q: How does a `K extends keyof T` constraint make an accessor type-safe?**
**Short:** Tying the key parameter to the object parameter lets the return type be the indexed access `T[K]`, so each key yields its own value type.

`function get<T extends object, K extends keyof T>(o: T, k: K): T[K]` returns `number` for `"age"`
and `string` for `"id"` from one signature, and rejects an unknown key with 2345 naming the legal
ones. The failure mode is a dynamic key: a `string[]` of keys infers `K` as `string` and fails the
constraint — pass `as const` or use a `const` type parameter.

**Q: When should a method return `this` instead of its class type?**
**Short:** Returning this rather than the class name keeps a fluent chain working in subclasses, because the type is rebound to the receiver at each call site.

`where(c: string): Query` in a base class breaks `new PagedQuery().where(...).limit(50)` with
`Property 'limit' does not exist on type 'Query'. (2339)`, while `where(c: string): this` types the
whole chain as `PagedQuery`. `this` is a type parameter the compiler supplies and binds for you, so a
hand-written `<Self extends Query>` is strictly worse — the caller could name the wrong `Self`.

**Q: What do the `in` and `out` variance annotations `[4.7]` actually do?**
**Short:** Writing in and out states the variance the checker would otherwise derive structurally, documenting intent and cutting checker work without changing any assignability rule.

`interface Box<in out T>` declares invariance, `<out T>` covariance, `<in T>` contravariance. An
annotation contradicting the structure is an error — `not assignable ... as implied by variance
annotation` — so they double as an assertion about your own API. The payoff is on deep generic
hierarchies where structural variance computation is measurable, and nothing on a small interface.

**Q: Why does a callback parameter sometimes have an implicit `any`?**
**Short:** Callback parameters get their types from the signature that the callback is passed to, so a callback that no function type describes gets an implicit any.

`const f = x => x.length` reports `Parameter 'x' implicitly has an 'any' type. (7006)`, and so does an
arrow passed to a parameter of type `unknown`. Inside a generic call the symptom differs: when `B` has
no candidate yet, the parameter is `unknown` and its use reports 18046. That happens when a callback
stands before the callback that produces its type. Annotate a callback that stands alone, and put the
producing callback first; a plain value may stand anywhere.

**Q: What exactly does `strictFunctionTypes` change?**
**Short:** Only function-typed properties and standalone function types become contravariant in their parameters; method declarations are explicitly exempt and stay bivariant.

Under the flag, `(d: Dog) => void` is no longer assignable to `(a: Animal) => void`, with 2322
elaborating `Types of parameters 'd' and 'x' are incompatible`. Writing the same member with method
syntax opts out of the check entirely — which is why the same logical callback is checked or not
depending purely on `handle: (x: T) => void` versus `handle(x: T): void`. Prefer the property form
for anything you assign across types.

**Q: When does a type parameter belong on a class rather than on its methods?**
**Short:** A class type parameter is fixed once per instance and shared by every member, while a method parameter is chosen fresh at each call.

`class Cache<K, V>` puts `K` and `V` on the class because every `get` and `set` on one cache shares
them. `on<K extends keyof Events>(event: K, ...)` puts `K` on the method because each call selects a
different event and needs a different payload type. Hoisting a per-call parameter to the class forces
one instance per instantiation; pushing a shared one down to methods lets two members disagree.

---

## 13. Best Practices

1. **Count the appearances before adding a type parameter**, and keep the list under four. One
   appearance means delete it; only in the return type means you are writing an assertion.
2. **Default to `<T extends string>` over `<T>`** for anything tag-like — routes, event names, status
   codes — so literals survive without `as const` at every call.
3. **Use `const T` `[5.0]` for option tables and key lists**, and write the constraint as
   `readonly T[]` so that callers can pass `readonly` arrays too.
4. **Put `NoInfer<T>` on every parameter whose job is to be checked against another** — defaults,
   fallbacks, initial sort keys, subset selections.
5. **Type read-only array parameters as `readonly T[]`.** It accepts the same arguments and removes
   the mutable-covariance hole from your own code.
6. **Write callback members as arrow-typed properties, not methods**, wherever you want
   `strictFunctionTypes` to check them.
7. **Prefer a union parameter to an overload set** unless arity differs or the return type changes
   with a literal argument; a union caller fails an overload set with 2769.
8. **Put the callback that produces a type before the callback that uses it**, or the second one's
   parameter arrives as `unknown`.
9. **Return `this` from fluent methods**, never the class name, or every subclass breaks the chain.

---

## 14. Case Study

### An SDK whose "flexible" generics shipped a runtime crash

A platform team maintains an internal TypeScript 7.0 SDK used by 34 services and 210 engineers. Two
generic signatures written for flexibility caused a four-hour incident: a config typo passed type
checking and a batch job corrupted a shared array. Neither file contained an explicit `any`.

```ts
// BROKEN — three independent defects in nine lines
async function request<T>(path: string): Promise<T> {              // 1. T appears only in the return
  return (await fetch(path)).json() as Promise<T>;
}
function configure<M extends string>(modes: M[], initial: M): M {  // 2. initial defines the set
  return modes.includes(initial) ? initial : modes[0]!;
}
function auditAll(records: AuditRecord[]): void {                  // 3. mutable covariance
  records.push({ kind: "synthetic" } as AuditRecord);
}

const mode = configure(["batch", "stream"], "steam");   // typo compiles: M widened to include "steam"
const user = await request<{ id: string; plan: string }>("/v1/me");
user.plan.toUpperCase();                                // TypeError when the field is absent
```

The typo is the instructive one. `initial` was written to be **validated against** `modes`, but as an
ordinary parameter it is an inference site, so `M` became `"batch" | "stream" | "steam"` and the
checker could never reject it. At runtime `modes.includes("steam")` was false, so the job ran in
`batch` mode, the first entry, for 41 minutes before anyone noticed.

```ts
// FIX — one blocked inference site, one parser, one readonly annotation
function configure<M extends string>(modes: readonly M[], initial: NoInfer<M>): M {
  return modes.includes(initial) ? initial : modes[0]!;
}
// configure(["batch", "stream"], "steam");
// Argument of type '"steam"' is not assignable to parameter of type '"batch" | "stream"'. (2345)

async function request<T>(path: string, parse: (v: unknown) => T): Promise<T> {
  return parse(await (await fetch(path)).json());       // T now has a real inference site
}
const user = await request("/v1/me", parseUser);        // T inferred from parseUser's return

function auditAll(records: readonly AuditRecord[]): void {
  for (const r of records) sink.write(r);
  // records.push(...);  Property 'push' does not exist on type 'readonly AuditRecord[]'. (2339)
}
```

**What the migration cost.** `NoInfer` on `configure` produced 7 errors across 4 services, 3 of them
real typos in mode names that had been silently running in fallback. Threading a parser through
`request` touched 96 call sites via a `ts-morph` codemod; 12 of them were asserting a shape the API
had not returned since a v2 field rename. The `readonly` annotations produced 2 errors, both
functions mutating a caller's array by accident. Check time moved from 11.2s to 11.4s.

**The lesson.** Both defects were the same defect in different clothes: a type parameter that nothing
on the call side constrained. `request<T>` had no inference site, so the caller invented `T`;
`configure`'s `initial` had one too many, so the argument being validated defined the rule it was
checked against. Ask of every parameter where its candidate comes from and how many positions it
links — a parameter with no answer to the first is an assertion, and one with the answer "one" to the
second is noise.
