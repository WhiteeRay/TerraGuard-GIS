export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function notFound(resource) {
  return new HttpError(404, `${resource} not found.`);
}
