import test from "node:test";
import assert from "node:assert/strict";
import { getProjectStatus, isValidProgress } from "../app.js";

test("zero progress is Not Started", () => {
  assert.equal(getProjectStatus(0), "Not Started");
});

test("partial progress is In Progress", () => {
  assert.equal(getProjectStatus(45), "In Progress");
});

test("100 percent progress is Completed", () => {
  assert.equal(getProjectStatus(100), "Completed");
});

test("progress validation accepts whole numbers from 0 to 100", () => {
  assert.equal(isValidProgress(0), true);
  assert.equal(isValidProgress(75), true);
  assert.equal(isValidProgress(100), true);
});

test("progress validation rejects values outside the range and decimals", () => {
  assert.equal(isValidProgress(-1), false);
  assert.equal(isValidProgress(101), false);
  assert.equal(isValidProgress(12.5), false);
});
