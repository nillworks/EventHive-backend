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

export const bookingCancel = async (userId: number, bookingId: number) => {
  // 1. Find booking and lock its row
  const bookingResult = await pool.query(
    `SELECT
        b.id,
        b.event_id,
        b.attendee_id,
        b.tickets_booked,
        b.total_price,
        b.status,
        e.date
      FROM bookings AS b
      INNER JOIN events AS e ON b.event_id = e.id
      WHERE b.id = $1
      FOR UPDATE OF b`,
    [bookingId],
  );

  if (bookingResult.rows.length === 0) {
    throw throwErrorResponse(404, 'Booking not found');
  }

  // 2. Check booking ownership
  if (Number(bookingResult.rows[0].attendee_id) !== Number(userId)) {
    throw throwErrorResponse(
      403,
      'You are not authorized to cancel this booking',
    );
  }

  // 3. Check booking status
  if (bookingResult.rows[0].status === 'cancelled') {
    throw throwErrorResponse(409, 'Booking is already cancelled');
  }

  // 4. Check event date
  if (new Date(bookingResult.rows[0].date).getTime() <= Date.now()) {
    throw throwErrorResponse(
      400,
      'Cannot cancel booking after the event has started',
    );
  }

  // 5. Restore available seats
  await pool.query(
    `UPDATE events
       SET available_seats = available_seats + $1
       WHERE id = $2`,
    [bookingResult.rows[0].tickets_booked, bookingResult.rows[0].event_id],
  );

  // 6. Update booking status
  const cancelledBooking = await pool.query(
    `UPDATE bookings
       SET status = 'cancelled',
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
    [bookingId],
  );

  return cancelledBooking.rows[0];
};
