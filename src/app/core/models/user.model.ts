export interface User {
  id: string;
  name: string;
  email: string;
  username?: string;
  avatar?: string;
  role: 'admin' | 'user' | 'manager';
}

