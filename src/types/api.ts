export interface ApiResult<T> {
  succeeded: boolean;
  errors: string[];
  message: string;
  data?: T;
}
