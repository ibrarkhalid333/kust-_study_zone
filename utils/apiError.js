export class apiError extends Error {
  constructor(statusCode, msg) {
    super(msg);
    this.statusCode = statusCode;
    // Error.captureStackTrace(this, this.constructor);
  }

  toJSON() {
    return {
      success: false,
      statusCode: this.statusCode,
      message: this.message,
    };
  }
}
