import { applyDecorators } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';

export function ExtraStrictThrottle() {
  return applyDecorators(
    Throttle({
      default: { limit: 3, ttl: 360000 },
    }),
  );
}
