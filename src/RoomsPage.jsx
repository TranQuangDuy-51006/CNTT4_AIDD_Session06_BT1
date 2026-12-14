import {useEffect, useRef, useState} from 'react';
import {formatDate} from './utils/date.js';

export default function RoomsPage({date, onDateChange, onSelectRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const dateInputRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    fetch(`/api/rooms?date=${encodeURIComponent(date)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải danh sách phòng họp.');
        return response.json();
      })
      .then((data) => {
        if (!cancelled) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Không thể tải danh sách phòng họp.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [date]);

  const openDatePicker = () => {
    if (dateInputRef.current && typeof dateInputRef.current.showPicker === 'function') {
      try {
        dateInputRef.current.showPicker();
      } catch {
        dateInputRef.current.focus();
      }
    }
  };

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>

      <div className="toolbar">
        <label className="date-filter" onClick={openDatePicker}>
          <span>Ngày: {formatDate(date)}</span>
          <input
            ref={dateInputRef}
            type="date"
            aria-label="Chọn ngày"
            className="date-filter-input"
            value={date}
            onChange={(event) => {
              if (event.target.value) onDateChange(event.target.value);
            }}
          />
        </label>
      </div>

      {error && <p className="feedback feedback-error">{error}</p>}
      {loading && <p className="empty-state">Đang tải danh sách phòng họp...</p>}

      {!loading && !error && (
        <div className="card-grid">
          {rooms.map((room) => (
            <article key={room.id} className="card">
              <h2 className="card-title">{room.name}</h2>
              <p className="card-text">Sức chứa: {room.capacity} người</p>

              <div className="card-slots">
                {room.bookings && room.bookings.length > 0 ? (
                  room.bookings.map((booking) => (
                    <p key={booking.id} className="card-text">
                      {booking.start_time}–{booking.end_time} đã đặt
                    </p>
                  ))
                ) : (
                  <p className="card-text">Còn trống cả ngày</p>
                )}
              </div>

              <div className="card-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onSelectRoom(String(room.id), date)}
                >
                  Đặt phòng này
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
