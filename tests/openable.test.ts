import { test } from "node:test";
import assert from "node:assert/strict";
import { canOpen } from "../src/features/projects/openable";
import { demoGroups, demoPosts, demoProjects, demoSettings, demoTools } from "../src/features/content/demo";
import { schemas } from "../src/features/content/validation";

test("the try page offers projects with a real link, and not the ones that only have a video", () => {
  assert.deepEqual(demoProjects.filter(canOpen).map((project) => project.slug), ["casfyre", "hi-stranger", "birthday-funland", "vaikusruum", "the-last-customer"]);
});

test("the starter content fits the editor's own limits, translations included", () => {
  const check = (collection: keyof typeof schemas, rows: object[]) => {
    for (const row of rows) {
      const fields = Object.fromEntries(Object.entries(row).filter(([key]) => !["id", "created_at", "updated_at"].includes(key)));
      const result = schemas[collection].safeParse(fields);
      assert.ok(result.success, `${collection}: ${JSON.stringify(result.error?.issues)}`);
    }
  };
  check("projects", demoProjects); check("posts", demoPosts); check("tools", demoTools); check("tool-groups", demoGroups); check("settings", [demoSettings]);
});
