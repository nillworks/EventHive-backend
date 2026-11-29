const throwErrorResponse = (statusCode: number = 500, message: string) => {
  const error = new Error(message) as Error & { statusCode: number };

  error.statusCode = statusCode;

  return error;
};

export default throwErrorResponse;
