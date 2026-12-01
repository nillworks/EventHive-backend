import { pool } from '../../../database';
import throwErrorResponse from '../../../utils/throwErrorResponse';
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
    throw throwErrorResponse(404, 'event not found in the database!');
  }

  const userInformation = await pool.query(
    `SELECT id, name, email FROM users WHERE id = $1`,
    [result.rows[0].organizer_id],
  );

  return { ...result.rows[0], organizer: userInformation.rows[0] };
};

export const updateEvent = async (
  payload: any,
  id: number,
  reqUserId: number,
) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;

  // 1. Validation
  if (
    Object.keys(payload).length === 0 ||
    title === '' ||
    description === '' ||
    category === '' ||
    date === '' ||
    location === '' ||
    total_seats === '' ||
    price === '' ||
    (total_seats !== undefined && total_seats <= 0) ||
    (price !== undefined && price < 0)
  ) {
    throw throwErrorResponse(400, 'At least one valid field must be provided');
  }

  // 2. Check event
  const res = await pool.query(`SELECT * FROM events WHERE id = $1`, [id]);

  if (res.rowCount === 0) {
    throw throwErrorResponse(404, 'Event not found!');
  }

  // 3. Check ownership
  if (Number(reqUserId) !== Number(res.rows[0].organizer_id)) {
    throw throwErrorResponse(403, 'Not the Owner!');
  }

  // 4. Calculate sold tickets
  let total_available_seats = null;

  if (total_seats !== undefined) {
    const bookingData = await pool.query(
      `
      SELECT COALESCE(SUM(tickets_booked), 0) AS sold
      FROM bookings
      WHERE event_id = $1
      AND status = 'confirmed'
      `,
      [id],
    );

    const sold = Number(bookingData.rows[0].sold);

    if (total_seats < sold) {
      throw throwErrorResponse(
        400,
        `Total seats cannot be less than sold tickets (${sold}).`,
      );
    }

    total_available_seats = total_seats - sold;
  }

  // 5. Update event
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
      available_seats = COALESCE($8, available_seats),
      updated_at = NOW()
    WHERE id = $9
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
      total_available_seats,
      id,
    ],
  );

  return { ...result.rows[0], price: Number(result.rows[0].price) };
};

export const deleteEvent = async (id: number, organizerId: number) => {
  // check event exists
  const eventExists = await pool.query(
    `SELECT id , organizer_id FROM events WHERE id =$1 FOR UPDATE`,
    [id],
  );

  if (eventExists.rowCount === 0) {
    throw throwErrorResponse(404, 'Event not found!!');
  }

  // Check event ownership
  if (eventExists.rows[0].organizer_id !== organizerId) {
    throw throwErrorResponse(403, 'You are not allowed to delete this event');
  }

  const bookingResult = await pool.query(
    `SELECT id
       FROM bookings
       WHERE event_id = $1
       AND status = $2
       LIMIT 1`,
    [id, 'confirmed'],
  );

  if (bookingResult.rows.length > 0) {
    throw throwErrorResponse(
      400,
      'Cannot delete event with confirmed bookings',
    );
  }

  const deleteEvent = await pool.query('DELETE FROM events WHERE id =$1', [id]);

  return deleteEvent.rows;
};
