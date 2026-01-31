export class apiResponse {
  constructor(statusCode, data = null, msg) {
    (this.statusCode = statusCode),
      (this.sucess = true),
      (this.data = data),
      (this.message = msg);
  }
}
