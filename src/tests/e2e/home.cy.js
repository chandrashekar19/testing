import { describe, it } from "vitest";
import cy from "cypress";

describe("Home Page", () => {
  it("increments counter", () => {
    cy.visit("/");
    cy.contains("Count: 0");
    cy.contains("Increment").click();
    cy.contains("Count: 1");
  });
});
