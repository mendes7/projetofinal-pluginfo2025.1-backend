import { applyDecorators } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';

export function StrictThrottle() {
  return applyDecorators(
    Throttle({
      default: { limit: 5, ttl: 60000 },
    }),
  );
}
