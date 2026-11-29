import { pool } from '../../../database';
import throwErrorResponse from '../../../utils/throwErrorResponse';

export const ticketsBooking = async (createBookingPayload: any) => {
  const { event_id, tickets_booked, attendee_id } = createBookingPayload;

  const eventResult = await pool.query(
    `
    SELECT id , organizer_id, date, available_seats, price FROM events WHERE id=$1 FOR UPDATE`,
    [event_id],
  );

  if (eventResult.rows.length === 0) {
    throw throwErrorResponse(404, 'Event not found');
  }

  if (Number(eventResult.rows[0].organizer_id) === Number(attendee_id)) {
    throw throwErrorResponse(403, 'Organizers cannot book their own events');
  }

  if (new Date(eventResult.rows[0].date).getTime() <= Date.now()) {
    throw throwErrorResponse(400, 'Event has already passed');
  }

  if (Number(eventResult.rows[0].available_seats) < tickets_booked) {
    throw throwErrorResponse(400, 'Insufficient seats available');
  }

  await pool.query(
    `UPDATE events
       SET available_seats = available_seats - $1
       WHERE id = $2`,
    [tickets_booked, event_id],
  );

  const totalPrice = Number(eventResult.rows[0].price) * tickets_booked;

  const bookingResult = await pool.query(
    `INSERT INTO bookings (
    event_id,
    attendee_id,
    tickets_booked,
    total_price,
    status
  )
  VALUES ($1, $2, $3, $4, $5)
  RETURNING *`,
    [event_id, attendee_id, tickets_booked, totalPrice, 'confirmed'],
  );

  return {
    ...bookingResult.rows[0],
    total_price: Number(bookingResult.rows[0].total_price),
  };
};

export const getUserBookings = async (userId: number) => {
  const result = await pool.query(
    `
    SELECT
      b.id,
      b.tickets_booked,
      b.total_price,
      b.status,
      b.created_at,

      e.id AS event_id,
      e.title,
      e.date,
      e.location

    FROM bookings AS b

    INNER JOIN events AS e
    ON b.event_id = e.id

    WHERE b.attendee_id = $1

    ORDER BY b.created_at DESC
    `,
    [userId],
  );

  return result.rows.map(booking => ({
    id: booking.id,

    event: {
      id: booking.event_id,
      title: booking.title,
      date: booking.date,
      location: booking.location,
    },

    tickets_booked: booking.tickets_booked,
    total_price: booking.total_price,
    status: booking.status,
    created_at: booking.created_at,
  }));
};
