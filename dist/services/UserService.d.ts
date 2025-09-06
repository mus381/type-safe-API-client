import { ApiClient } from '../ApiClient.js';
import type { User } from '../interfaces/User.js';
export declare class UserService extends ApiClient {
    constructor();
    getUsers(): Promise<User[]>;
    getUser(id: number): Promise<User>;
    createUser(data: Omit<User, 'id'>): Promise<User>;
    updateUser(id: number, data: Partial<User>): Promise<User>;
    deleteUser(id: number): Promise<void>;
}
//# sourceMappingURL=UserService.d.ts.map