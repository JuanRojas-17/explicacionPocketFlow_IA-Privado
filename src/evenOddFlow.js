import { Node, Flow } from "pocketflow";

/**
 * Nodo único:
 * 1. Lee shared.number
 * 2. Determina si es par o impar
 * 3. Guarda shared.result
 */
class EvenOddNode extends Node {
  prep(shared) {
    return shared.number;
  }

  exec(number) {
    if (typeof number !== "number") {
      throw new Error("Number must be a number");
    }
    return number % 2 === 0 ? "even" : "odd";
  }

  post(shared, prepRes, execRes) {
    shared.result = execRes;
    return null; // no hay más nodos
  }
}

export function buildEvenOddFlow() {
  return new Flow(new EvenOddNode());
}

    /*

    ### RESUMEN ###
    1. "Shared" es una "mochila" de datos que viaja por el flujo
    2. "prep" tomarà la entrada
    3. "exec" resolverà el algoritmo
    4. "post" guardarà el resultado
    5. "return null" significarà que "no hay siguiente paso"

    */