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
