export type LoginTab = 'pwd' | 'sms';

export interface PwdForm {
  username: string;
  password: string;
}

export interface SmsForm {
  phone: string;
  code: string;
}
