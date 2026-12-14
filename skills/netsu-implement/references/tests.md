# Tests

Loaded when writing or changing a test. Which change needs which kind of test is
`references/code.md` §4; this file is how to write one that can fail.

1. [Red first](#1-red-first)
2. [Name the break](#2-name-the-break)
3. [Mocks](#3-mocks)
4. [The mutation check](#4-the-mutation-check)

## 1. Red first

For new logic — a function, a branch, a handler, a state change — and for a bug, the test comes
before the code. A component, a config, a migration: the check in `references/code.md` §4 instead.

1. Write one test for one behaviour, through the public function.
2. Run it. It must **fail**, on its assertion, for the reason you expect: the behaviour is
   missing. An import error, a typo or a syntax error is not a red; fix it and run again.
3. It passes at once: it tests behaviour that already exists. Change the test, not the code.
4. Write the least code that turns it green. Run it, then the touched modules.
5. Green, and only then, clean up the code you just wrote — never the code around it. Tests stay
   green through the cleanup.

Already wrote the code first: the test must still be seen red once, against the untouched code
(`references/code.md` §4).

## 2. Name the break

Before writing the body, name the production change that would make this test fail. Cannot name
one: test a behaviour you can observe instead.

**The expected value is a literal, derived by hand.** One computed by the code under test passes
whatever that code does:

```ts
// ❌ Mirror: the same function builds both sides
expect(buildQuery({ tag: "urgent" })).toBe(buildQuery({ tag: "urgent" }));
// ✅ Hand-derived literal
expect(buildQuery({ tag: "urgent" })).toBe('tag:"urgent"');
```

**Test the behaviour that depends on a decision, not the decision.** Not
`expect(MAX_RETRIES).toBe(5)` but "a failing call is tried 5 times, and a 6th never happens". A
test that fails only when someone changes a constant or a message on purpose sleeps through bugs.

**Run it, never grep it.** A script, a config or a generated file is tested by running it on a
controlled input and checking its output, exit code or side effect — not by asserting that its
text contains a line.

## 3. Mocks

- **Never assert on the mock.** `expect(getByTestId("sidebar-mock"))` proves the mock is there.
  Assert what the real component does, or remove the mock.
- **Mock the slow or external level only** — the network, the clock, a server start. Before
  replacing a method, read what it does: a side effect the test needs (a file written, a cache
  filled) stays real.
- **A mocked response has the full real shape**, every documented field, not only the ones the
  test reads. Code downstream reads the others.
- **A double checks what the contract says**: arguments, call count, order. One that accepts
  anything verifies nothing. Each branch — success, error, malformed — gets its own fixture.
- **Mock setup longer than the test**: switch to the real components.
- **Cleanup only tests need lives in test utilities**, never as a method on the production class.

## 4. The mutation check

Before the report, go through the kinds below that apply to the lines you wrote, and name the test
that would fail for each:

- a wrong constant or argument;
- the wrong branch taken;
- a missing state change or side effect;
- an empty or default return;
- no check for zero, empty, null, unauthorised or malformed input.

Then run one for real, on the line that carries the change: alter it, run the touched tests, see
one fail, restore it. It goes in the report's **Checks run** as `mutation: <path:line> → <test>
failed`. A kind no test catches: add the test, or name the unprotected behaviour in the notes with
`path:line`.
