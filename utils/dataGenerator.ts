import { randomUUID } from 'crypto';
import { User } from '../types';

export function generateUser(): User {
  // unique across parallel workers: timestamp plus random suffix
  const id = `${Date.now().toString(36)}${randomUUID().slice(0, 6)}`;
  return {
    firstName: 'Test',
    lastName: 'User',
    address: '12 Marine Drive',
    city: 'Kochi',
    state: 'Kerala',
    zipCode: '682001',
    phone: '9876543210',
    ssn: '123-45-6789',
    username: `usr${id}`,
    password: 'Pass@1234',
  };
}
