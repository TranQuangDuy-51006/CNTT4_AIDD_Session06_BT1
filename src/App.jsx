import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';

const NAV_ITEMS = [
  {id: 'book', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

const VALID_TABS = new Set(NAV_ITEMS.map((item) => item.id));

const getTabFromHash = () => {
  const hash = window.location.hash.replace(/^#/, '');
  return VALID_TABS.has(hash) ? hash : 'book';
};

export default function App() {
  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [selectedDate, setSelectedDate] = useState('2026-12-14');
  const [bookingDraft, setBookingDraft] = useState(null);

  useEffect(() => {
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (tabId) => {
    setActiveTab(tabId);
    if (window.location.hash !== `#${tabId}`) {
      window.location.hash = tabId;
    }
  };

  const handleSelectRoom = (roomId, date) => {
    setBookingDraft({roomId, date});
    navigate('book');
  };

  return (
    <div className="app-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="nav-links" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activeTab === item.id ? 'nav-link active' : 'nav-link'}
                aria-current={activeTab === item.id ? 'page' : undefined}
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="container">
        {activeTab === 'book' && (
          <section>
            <h1 className="page-title">Đặt phòng</h1>
            <BookingForm initialRoomId={bookingDraft?.roomId} initialDate={bookingDraft?.date} />
          </section>
        )}
        {activeTab === 'rooms' && (
          <RoomsPage
            date={selectedDate}
            onDateChange={setSelectedDate}
            onSelectRoom={handleSelectRoom}
          />
        )}
        {activeTab === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}
