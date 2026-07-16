import { type DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      _id?: string;
      uid?: string;
      role?: string;
      provider?: string;
    } & DefaultSession['user'];
  }

  interface User {
    _id?: string;
    uid?: string;
    role?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    _id?: string;
    uid?: string;
    role?: string;
  }
}