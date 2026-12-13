export type Operator = '+' | '-' | '*' | 'x' | '/' | '^';

export function calculate(a: number, op: string, b: number): number {
  switch (op) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
    case 'x':
      return a * b;
    case '/':
      if (b === 0) {
        throw new Error('0으로 나눌 수 없습니다.');
      }
      return a / b;
    case '^':
      return a ** b;
    default:
      throw new Error(`알 수 없는 연산자: ${op}`);
  }
}
