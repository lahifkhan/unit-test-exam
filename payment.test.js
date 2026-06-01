const checkPayment = require("./payment");

describe("checkPayment()", () => {
  test("amount greater than 100 is accepted", () => {
    const r = checkPayment(150);
    expect(r.success).toBe(true);
  });

  test("amount equal to 100 is accepted", () => {
    const r = checkPayment(100);
    expect(r.success).toBe(true);
  });

  // finish your code here

  test("amount equal max number is accepted", () => {
    const r = checkPayment(Number.MAX_SAFE_INTEGER);
    expect(r.success).toBe(true);
  });

  test("amount less than 100 is rejected", () => {
    const r = checkPayment(99);
    expect(r.success).toBe(false);
  });

  test("amount equal 0 is rejected", () => {
    const r = checkPayment(0);
    expect(r.success).toBe(false);
  });

  test("amount equal negetive is rejected", () => {
    const r = checkPayment(-11);
    expect(r.success).toBe(false);
  });

  test("amount equal null is rejected", () => {
    const r = checkPayment(null);
    expect(r.success).toBe(false);
  });

  test("amount equal string value is rejeted", () => {
    const r = checkPayment("150");
    expect(r.success).toBe(false);
  });

  test("amount equal undefined is rejected", () => {
    const r = checkPayment(undefined);
    expect(r.success).toBe(false);
  });
});
