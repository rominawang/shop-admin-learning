import { addLog } from '@/api/log';
import { getAuthPack } from '@/api/auth';

export async function writeLog(page: string, action: string) {
  const auth = await getAuthPack();
  if (!auth.user) return;
  await addLog({ username: auth.user.username, page, action });
}
