import { pool } from '../../../database';
import { IEvent } from '../types/event.types';

export const createEvent = async (eventPayload: IEvent) => {
  const { title, description, category, date, location, total_seats, price } =
    eventPayload;

  const result = await pool.query(
    `

INSERT INTO events (
title,  description,  category,  date,  location,  total_seats, price,
) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *

    `,
    [title, description, category, date, location, total_seats, price],
  );

  return result.rows[0];
};
