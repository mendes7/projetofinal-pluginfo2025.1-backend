import { Transform, TransformFnParams } from 'class-transformer';
import Decimal from 'decimal.js';

export function TransformDecimal() {
  return Transform(({ value }: TransformFnParams) => {
    if (value === null || value === undefined) {
      return undefined;
    }

    const stringValue = String(value).trim();

    if (stringValue === '') {
      return undefined;
    }

    try {
      return new Decimal(stringValue);
    } catch {
      return undefined;
    }
  });
}
