// src/services/UserService.ts
import { ApiClient } from '../ApiClient.js';
export class UserService extends ApiClient {
    constructor() {
        super('https://jsonplaceholder.typicode.com');
    }
    getUsers() {
        return this.get('/users');
    }
    getUser(id) {
        return this.get(`/users/${id}`);
    }
    createUser(data) {
        return this.post('/users', data);
    }
    updateUser(id, data) {
        return this.put(`/users/${id}`, data);
    }
    deleteUser(id) {
        return this.delete(`/users/${id}`);
    }
}
//# sourceMappingURL=UserService.js.map