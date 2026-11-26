import { pool } from '../../../database';
import { IUserPayload } from '../types/auth.types';

export const createUser = async (usersPayload: IUserPayload) => {
  const { name, email, password, role } = usersPayload;

  const result = await pool.query(
    `INSERT INTO users (name, email, password ,role)
     VALUES ($1, $2, $3 ,$4) RETURNING *`,
    [name, email, password, role],
  );

  delete result.rows[0].password;

  return result;
};

export const findUserByEmail = async (email: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);

  return result.rows[0];
};
