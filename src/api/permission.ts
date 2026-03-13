import request from './client';
import type { RolePermMap, PermPatch, FullPerm } from '@/types/permission';

export function getRolePerms() {
  return request.get<any, RolePermMap>('/api/permissions/roles');
}

export function saveRolePerm(role: string, data: FullPerm) {
  return request.put(`/api/permissions/roles/${role}`, data) as Promise<boolean>;
}

export function getUserPerm(id: string) {
  return request.get<any, PermPatch>(`/api/permissions/users/${id}`);
}

export function saveUserPerm(id: string, data: PermPatch) {
  return request.put(`/api/permissions/users/${id}`, data) as Promise<boolean>;
}
