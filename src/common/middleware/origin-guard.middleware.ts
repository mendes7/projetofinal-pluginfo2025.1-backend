import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class OriginGuardMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const allowedOrigin = process.env.FRONTEND_URL;

    if (!allowedOrigin) {
      throw new Error('FRONTEND_URL environment variable is not set');
    }

    const origin = req.headers.origin;
    const referer = req.headers.referer;

    if (!origin && process.env.NODE_ENV === 'development') {
      return next();
    }

    if (origin && !this.isAllowedOrigin(origin, allowedOrigin)) {
      throw new ForbiddenException('Origin not allowed');
    }

    if (!origin && referer) {
      const refererOrigin = this.extractOriginFromReferer(referer);
      if (!this.isAllowedOrigin(refererOrigin, allowedOrigin)) {
        throw new ForbiddenException('Referer not allowed');
      }
    }

    if (!origin && !referer && process.env.NODE_ENV === 'production') {
      throw new ForbiddenException('No valid origin or referer');
    }

    next();
  }

  private isAllowedOrigin(
    requestOrigin: string,
    allowedOrigin: string,
  ): boolean {
    const normalizedRequestOrigin = requestOrigin.replace(/\/$/, '');
    const normalizedAllowedOrigin = allowedOrigin.replace(/\/$/, '');

    return normalizedRequestOrigin === normalizedAllowedOrigin;
  }

  private extractOriginFromReferer(referer: string): string {
    try {
      const url = new URL(referer);
      return `${url.protocol}//${url.host}`;
    } catch {
      return '';
    }
  }
}
