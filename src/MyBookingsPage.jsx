import {useEffect, useState} from 'react';
import {formatDate} from './utils/date.js';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [pendingCancel, setPendingCancel] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadBookings = () => {
    setLoading(true);
    setError('');
    fetch('/api/bookings?owner=Nam')
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải danh sách lịch đặt phòng.');
        return response.json();
      })
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Không thể tải danh sách lịch đặt phòng.');
        setLoading(false);
      });
  };

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    if (!pendingCancel) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) {
        setPendingCancel(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingCancel, submitting]);

  const confirmCancel = async () => {
    if (!pendingCancel) return;
    setSubmitting(true);
    setError('');
    setNotice('');
    try {
      const response = await fetch(`/api/bookings/${pendingCancel.id}/cancel`, {
        method: 'PATCH',
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || 'Không thể hủy lịch đặt phòng.');
      }
      setBookings((prev) =>
        prev.map((item) => (item.id === pendingCancel.id ? {...item, status: 'cancelled'} : item)),
      );
      setNotice('Đã hủy lịch thành công.');
      setPendingCancel(null);
    } catch (err) {
      setError(err.message || 'Không thể hủy lịch đặt phòng.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>

      {notice && <p className="feedback feedback-success">{notice}</p>}
      {error && <p className="feedback feedback-error">{error}</p>}
      {loading && <p className="empty-state">Đang tải lịch của tôi...</p>}

      {!loading && !error && bookings.length === 0 && (
        <p className="empty-state">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article key={booking.id} className="card">
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-text">{booking.room_name}</p>
                <p className="card-text">
                  {formatDate(booking.date)} · {booking.start_time}–{booking.end_time}
                </p>

                <div className="card-status">
                  <span className={isCancelled ? 'badge badge-cancelled' : 'badge badge-booked'}>
                    {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>

                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-outline-danger"
                      onClick={() => {
                        setNotice('');
                        setError('');
                        setPendingCancel(booking);
                      }}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {pendingCancel && (
        <div className="modal-backdrop" role="presentation" onClick={() => !submitting && setPendingCancel(null)}>
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-dialog-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-dialog-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc chắn muốn hủy lịch &ldquo;{pendingCancel.title}&rdquo; tại {pendingCancel.room_name} (
              {formatDate(pendingCancel.date)} · {pendingCancel.start_time}–{pendingCancel.end_time}) không?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={submitting}
                onClick={() => setPendingCancel(null)}
              >
                Không hủy
              </button>
              <button
                type="button"
                className="btn-primary"
                disabled={submitting}
                onClick={confirmCancel}
              >
                {submitting ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
