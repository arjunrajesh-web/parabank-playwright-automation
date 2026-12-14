export const requiredRegistrationFields = [
  { field: 'firstName', error: 'First name is required' },
  { field: 'lastName',  error: 'Last name is required' },
  { field: 'address',   error: 'Address is required' },
  { field: 'city',      error: 'City is required' },
  { field: 'state',     error: 'State is required' },
  { field: 'zipCode',   error: 'Zip Code is required' },
  { field: 'ssn',       error: 'Social Security Number is required' },
  { field: 'username',  error: 'Username is required' },
  { field: 'password',  error: 'Password is required' },
] as const;

export const invalidLogins = [
  { name: 'wrong password',  username: 'validuser',   password: 'wrong' },
  { name: 'unknown user',    username: 'nouser_xyz1', password: 'Pass@1234' },
  { name: 'empty username',  username: '',            password: 'Pass@1234' },
  { name: 'empty password',  username: 'someuser',    password: '' },
  { name: 'both empty',      username: '',            password: '' },
];

export const invalidAmounts = [
  { name: 'empty amount',    amount: '' },
  { name: 'text amount',     amount: 'abc' },
  { name: 'special chars',   amount: '@#$' },
];