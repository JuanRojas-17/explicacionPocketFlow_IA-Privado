import { buildEvenOddFlow } from "../src/evenOddFlow.js";

describe("EvenOddFlow (Pocket Flow)", () => {

  test("Número par", async () => {
    const flow = buildEvenOddFlow();
    const shared = { number: 4 };

    await flow.run(shared);

    expect(shared.result).toBe("even");
  });

  test("Número impar", async () => {
    const flow = buildEvenOddFlow();
    const shared = { number: 5 };

    await flow.run(shared);

    expect(shared.result).toBe("odd");
  });

  test("Caso borde: cero", async () => {
    const flow = buildEvenOddFlow();
    const shared = { number: 0 };

    await flow.run(shared);

    expect(shared.result).toBe("even");
  });

  test("Error si no es número", async () => {
    const flow = buildEvenOddFlow();
    const shared = { number: "hola" };

    await expect(flow.run(shared))
      .rejects
      .toThrow("Number must be a number");
  });

});
