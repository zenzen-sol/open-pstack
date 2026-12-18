import assert from "node:assert/strict";
import { test } from "node:test";
import { readSany } from "./spec.ts";

const entry = (uid: number, node: string) => `<entry><UID>${uid}</UID>${node}</entry>`;

const sany = (comment: string) => `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<modules>
  <RootModule>M</RootModule>
  <context>
    ${entry(1, `<ModuleNode><uniquename>Sequences</uniquename><pre-comments>${comment}</pre-comments></ModuleNode>`)}
    ${entry(2, `<OpDeclNode><uniquename>x</uniquename><kind>3</kind></OpDeclNode>`)}
    ${entry(3, `<UserDefinedOpKind><uniquename>Init</uniquename><level>1</level></UserDefinedOpKind>`)}
    ${entry(4, `<ModuleNode><uniquename>M</uniquename><OpDeclNodeRef><UID>2</UID></OpDeclNodeRef><UserDefinedOpKindRef><UID>3</UID></UserDefinedOpKindRef></ModuleNode>`)}
  </context>
</modules>`;

test("reads a module whose comments SANY wraps in CDATA with angle brackets", () => {
  const read = readSany(
    sany("<![CDATA[(* changed on 4 Jun 2013 because original defined Tail(<< >>) = << >> . *)]]>"),
  );
  assert.deepEqual(read.variables, ["x"]);
  assert.deepEqual([...read.definitions.keys()], ["x", "Init"]);
});
