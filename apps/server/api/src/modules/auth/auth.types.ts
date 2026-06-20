export interface User {
  fullName: string;
  email: string;
  password: string;
  role: 'super_admin' | 'admin' | 'teacher' | 'student' | 'parent';
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}