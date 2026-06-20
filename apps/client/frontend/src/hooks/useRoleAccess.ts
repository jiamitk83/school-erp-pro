import { useAuth } from './useAuth';

interface RoleAccess {
  isAdmin: boolean;
  isTeacher: boolean;
  isStudent: boolean;
  isParent: boolean;
  isSuperAdmin: boolean;
  canAccess: (roles: string[]) => boolean;
}

export function useRoleAccess(): RoleAccess {
  const { user } = useAuth();
  const role = user?.role || '';

  return {
    isAdmin: role === 'admin',
    isTeacher: role === 'teacher',
    isStudent: role === 'student',
    isParent: role === 'parent',
    isSuperAdmin: role === 'super_admin',
    canAccess: (roles: string[]) => roles.includes(role),
  };
}