import type { NextFunction, Request, Response } from 'express';
import { ZodObject, type ZodType } from 'zod';

const validateRequest = (schema: ZodType) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const isRequestWrapper =
        schema instanceof ZodObject &&
        ('body' in schema.shape ||
          'params' in schema.shape ||
          'query' in schema.shape);

      if (isRequestWrapper) {
        const parsed = (await schema.parseAsync({
          body: req.body ?? {},
          params: req.params,
          query: req.query,
        })) as { body?: unknown };

        if (parsed.body !== undefined) {
          req.body = parsed.body;
        }
      } else {
        req.body = await schema.parseAsync(req.body ?? {});
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default validateRequest;
