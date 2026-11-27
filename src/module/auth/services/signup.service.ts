import { createUser, findUserByEmail } from '../repositories/auth.repositories';
import { IUserPayload } from '../types/auth.types';
import bcrypt from 'bcrypt';

const signupService = async (payload: IUserPayload) => {
  const existingUser = await findUserByEmail(payload.email);

  // if existing user
  if (existingUser) {
    throw new Error('User already exists with this email!');
  }

  // password hashed Business Logic
  const hashedPassword = await bcrypt.hash(payload.password, 10);

  // create a new user payload
  const createNewUserPayload: IUserPayload = {
    ...payload,
    password: hashedPassword,
  };

  const result = await createUser(createNewUserPayload);

  return result.rows[0];
};

export default signupService;
