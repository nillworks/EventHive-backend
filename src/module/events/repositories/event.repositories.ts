import { pool } from '../../../database';
import { IEvent } from '../types/event.types';

export const createEvent = async (
  eventPayload: IEvent,
  organizerId: number,
) => {
  const { title, description, category, date, location, total_seats, price } =
    eventPayload;

  const result = await pool.query(
    `
      INSERT INTO events (
        title,
        description,
        category,
        date,
        location,
        total_seats,
        available_seats,
        price,
        organizer_id
      )
      VALUES ($1, $2, $3, $4, $5, $6, $6, $7, $8)
      RETURNING *
    `,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizerId,
    ],
  );

  return result.rows[0];
};

export const getAllEvents = async (search?: string) => {
  const result = await pool.query(
    `
      SELECT *
      FROM events
      WHERE (
        $1::TEXT IS NULL
        OR title ILIKE $1
        OR description ILIKE $1
      )
      ORDER BY created_at DESC
    `,
    [search ? `%${search}%` : null],
  );

  return result.rows;
};

export const getByIdEvent = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM events WHERE id = $1
    `,
    [id],
  );

  // Check event exists
  if (result.rows.length === 0) {
    return null;
  }

  const userInformation = await pool.query(
    `SELECT id, name, email FROM users WHERE id = $1`,
    [result.rows[0].organizer_id],
  );

  return { ...result.rows[0], organizer: userInformation.rows[0] };
};

export const updateEvent = async (
  updateEventPayload: any,
  id: number,
  userId: number,
) => {
  const { title, description, category, date, location, total_seats, price } =
    updateEventPayload;

  // const

  const result = await pool.query(
    `
      UPDATE events
       SET 
         title = COALESCE($1, title),
         description = COALESCE($2, description),
         category = COALESCE($3, category),
         date = COALESCE($4, date),
         location = COALESCE($5, location),
         total_seats = COALESCE($6, total_seats),
         price = COALESCE($7, price),
         updated_at = NOW()
       WHERE id = $8
       RETURNING *
    `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      price ?? null,
      id,
    ],
  );

  return result.rows[0] ?? null;
};
