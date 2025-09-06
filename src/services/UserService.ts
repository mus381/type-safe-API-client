// src/services/UserService.ts
import { ApiClient } from '../ApiClient.js';
import type { User } from '../interfaces/User.js';

export class UserService extends ApiClient {
  public constructor() {
    super('https://jsonplaceholder.typicode.com');
  }

  public getUsers(): Promise<User[]> {
    return this.get<User[]>('/users');
  }

  public getUser(id: number): Promise<User> {
    return this.get<User>(`/users/${id}`);
  }

  public createUser(data: Omit<User, 'id'>): Promise<User> {
    return this.post<User>('/users', data);
  }

  public updateUser(id: number, data: Partial<User>): Promise<User> {
    return this.put<User>(`/users/${id}`, data);
  }

  public deleteUser(id: number): Promise<void> {
    return this.delete<void>(`/users/${id}`);
  }
}