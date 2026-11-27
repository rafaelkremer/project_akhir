interface User {
    id: number;
    username: string;
    password: string;
    role: 'admin' | 'user';
}

export const users: User[] = [
    { id: 1, username: 'rafael', password: '123', role: 'admin' },
    { id: 2, username: 'user', password: 'user123', role: 'user' },
];