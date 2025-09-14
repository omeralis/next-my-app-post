export type UserRecord = {
  id: string;
  name: string;
  email: string;
  age?: number;
  passwordHash: string;
  createdAt: string;
};

const users = new Map<string, UserRecord>();

export const db = {
  findUserByEmail: (email: string) => users.get(email.toLowerCase()) ?? null,
  createUser: (u: UserRecord) => {
    users.set(u.email.toLowerCase(), u);
    return u;
  },
};