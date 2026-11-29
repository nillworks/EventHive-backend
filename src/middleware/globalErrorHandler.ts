import type { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

type TValidationErrorItem = {
  field: string;
  message: string;
};

const formatZodError = (err: ZodError) => {
  const errors: TValidationErrorItem[] = err.issues.map((issue) => {
    const pathSegments =
      issue.path.length > 1 &&
      (issue.path[0] === 'body' ||
        issue.path[0] === 'params' ||
        issue.path[0] === 'query')
        ? issue.path.slice(1)
        : issue.path;

    return {
      field: pathSegments.map(String).join('.') || 'body',
      message: issue.message,
    };
  });

  return {
    statusCode: 400,
    message: 'Validation Error',
    errors,
  };
};

// Global Error Handling Middleware
const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err instanceof ZodError) {
    const formatted = formatZodError(err);
    res.status(formatted.statusCode).json({
      success: false,
      message: formatted.message,
      errors: formatted.errors,
    });
    return;
  }

  const statusCode = err?.statusCode || 500;
  const message = err?.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default globalErrorHandler;
