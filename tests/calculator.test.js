const { add, subtract, multiply, divide } = require("../src/calculator");

describe("Calculator", () => {
  test("adds numbers", () => {
    expect(add(10, 5)).toBe(15);
  });

  test("subtracts numbers", () => {
    expect(subtract(10, 5)).toBe(5);
  });

  test("multiplies numbers", () => {
    expect(multiply(10, 5)).toBe(50);
  });

  test("divides numbers", () => {
    expect(divide(10, 5)).toBe(2);
  });

  test("rejects division by zero", () => {
    expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
  });
});
