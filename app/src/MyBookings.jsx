import {useEffect, useState} from 'react';

const DAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(value) {
  const [y, m, d] = String(value).split('-').map(Number);
  if (!y || !m || !d) return value;
  const day = DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${day}, ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}`;
}

export default function MyBookings({onBookRoom}) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmingId, setConfirmingId] = useState(null);
  useEffect(() => {
    let active = true;
    fetch('/api/bookings?owner=Nam')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách lịch');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setBookings(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const cancelBooking = async (id) => {
    setError('');
    try {
      const response = await fetch(`/api/bookings/${id}/cancel`, {method: 'PATCH'});
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || 'Không thể hủy lịch');
      }
      setConfirmingId(null);
      setBookings((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <p className="status-text">Đang tải lịch đặt phòng...</p>;
  }

  return (
    <section className="my-bookings">
      {error && <p className="error-text">{error}</p>}
      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>Bạn chưa có lịch đặt phòng nào.</p>
          <button type="button" className="btn-primary" onClick={() => onBookRoom && onBookRoom()}>Đặt phòng</button>
        </div>
      ) : (
        <div className="booking-list">
          {bookings.map((booking) => (
            <article className="booking-card" key={booking.id}>
              <div className="booking-card-main">
                <div>
                  <h3 className="booking-title">{booking.title}</h3>
                  <p className="booking-room">{booking.roomName}</p>
                  <p className="booking-time">{formatDate(booking.date)} · {booking.startTime}–{booking.endTime}</p>
                </div>
                <div className="booking-actions">
                  {confirmingId === booking.id ? (
                    <>
                      <button type="button" className="btn-cancel" onClick={() => cancelBooking(booking.id)}>Chắc chắn hủy</button>
                      <button type="button" className="btn-secondary" onClick={() => setConfirmingId(null)}>Giữ lại</button>
                    </>
                  ) : (
                    <button type="button" className="btn-cancel" onClick={() => setConfirmingId(booking.id)}>Hủy</button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
