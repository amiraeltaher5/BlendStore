import { Injectable } from '@angular/core';
import { IUser } from '../models/iuser';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  private user: IUser = {
    name: 'Amira Mohammed',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=200',
    email: 'amira@blendstore.com',
    phone: '+20 100 000 0000',
    creditCard: '1234567890123456',
  };

  getUser(): IUser {
    return this.user;
  }
}