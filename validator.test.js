const { isValidPassword } = require("./validator");

describe("isValidPassword", () => {
  test("should return  strong password", () => {
    const result = isValidPassword("Password1");
    expect(result.valid).toBe(true);
    expect(result.reason).toBe("");
  });
});

test("password is too short", () => {
  const result = isValidPassword("Pass1");
  expect(result.valid).toBe(false);
  expect(result.reason).toBe("Too short (min 8 characters)");
});

test("should fail if no uppercase letter", () => {
  const result = isValidPassword("password1");
  expect(result.valid).toBe(false);
  expect(result.reason).toBe("Must contain an uppercase letter");
});

test("should fail if no number", () => {
  const result = isValidPassword("Password");
  expect(result.valid).toBe(false);
  expect(result.reason).toBe("Must contain a number");
});

test("should fail if password is not a string", () => {
  const result = isValidPassword(12345678);
  expect(result.valid).toBe(false);
  expect(result.reason).toBe("Password must be string");
});
