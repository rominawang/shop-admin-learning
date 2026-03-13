export type TaskContent = '客服接待' | '打包发货' | '配送送货' | '售后处理' | '库存盘点' | '商品上架';

export interface TaskItem {
  id: string;
  name: string;
  content: TaskContent;
  userIds: string[];
  status: 'todo' | 'done';
  createdAt: string;
  completedAt?: string;
}
