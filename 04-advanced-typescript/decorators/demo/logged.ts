const calls: string[] = [];

function logged<This, A extends unknown[], R>(
  method: (this: This, ...args: A) => R,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: A) => R>,
) {
  return function (this: This, ...args: A): R {
    calls.push(String(context.name));
    return method.apply(this, args);
  };
}

class Calculator {
  @logged
  add(a: number, b: number): number {
    return a + b;
  }
}

const result = new Calculator().add(2, 3);
if (result !== 5 || calls.join() !== "add") throw new Error("decorator failed");
console.log("decorators: ok");
