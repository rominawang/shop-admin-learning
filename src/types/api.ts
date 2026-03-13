export interface ApiRes<T> {
  code: number;
  message: string;
  data: T;
}

export interface PageRes<T> {
  list: T[];
  total: number;
  current: number;
  pageSize: number;
}
