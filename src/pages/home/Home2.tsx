import { useState } from 'react';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import {
  add,
  calendarOutline,
  chatbubbleOutline,
  checkmark,
  chevronForward,
  locationOutline,
  lockClosed,
  peopleOutline,
  timeOutline,
} from 'ionicons/icons';
import NavMenu from '../sidenav/NavMenu';
import './FeedPage.css';

const spots = [
  {
    id: 1,
    host: 'Maya Chen',
    initials: 'MC',
    activity: 'Upper Body Strength',
    venue: 'Fitness Connection · Allen',
    date: 'Today',
    time: '6:30 PM',
    audience: 'friends',
    mutuals: 8,
    goal: '4-week strength block',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 2,
    host: 'Jordan Brooks',
    initials: 'JB',
    activity: 'Easy 5K Run',
    venue: 'Watters Creek Trail',
    date: 'Tomorrow',
    time: '7:00 AM',
    audience: 'community',
    mutuals: 3,
    goal: '10K prep',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 3,
    host: 'Alex Rivera',
    initials: 'AR',
    activity: 'Leg Day',
    venue: 'LA Fitness · West Plano',
    date: 'Tomorrow',
    time: '5:45 PM',
    audience: 'friends',
    mutuals: 5,
    goal: '',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1000&q=85',
  },
  {
    id: 4,
    host: 'Nina Patel',
    initials: 'NP',
    activity: 'Mobility + Core',
    venue: 'Oak Point Park',
    date: 'Saturday',
    time: '9:00 AM',
    audience: 'community',
    mutuals: 2,
    goal: 'Recovery week',
    image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1000&q=85',
  },
];

const FeedPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'friends' | 'community'>('all');
  const [requested, setRequested] = useState<number[]>([]);
  const visibleSpots = spots.filter(spot => filter === 'all' || spot.audience === filter);

  const requestSpot = (spotId: number) => {
    setRequested(current => current.includes(spotId) ? current : [...current, spotId]);
  };

  return (
    <>
      <NavMenu />
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start"><IonMenuButton /></IonButtons>
            <IonTitle><span className="spot-logo"><span className="spot-logo-mark">S</span>spotme</span></IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <main className="page-shell dashboard">
            <header className="dashboard-heading spot-heading">
              <div>
                <span className="eyebrow">Find your training partner</span>
                <h1>Who’s training with you?</h1>
                <p>Open Spots from friends and your local fitness community.</p>
              </div>
              <button className="primary-action" type="button" onClick={() => window.location.href = '/create'}>
                <IonIcon icon={add} /> Post a Spot
              </button>
            </header>

            <section className="spot-loop-strip glass-card">
              <div><span>01</span><strong>Post</strong><p>What · Where · When</p></div>
              <IonIcon icon={chevronForward} />
              <div><span>02</span><strong>Connect</strong><p>One person requests</p></div>
              <IonIcon icon={chevronForward} />
              <div><span>03</span><strong>Meet</strong><p>Confirm and coordinate</p></div>
            </section>

            <section className="spots-feed">
              <div className="feed-toolbar">
                <div className="section-heading">
                  <div><span className="eyebrow">Open Spots</span><h2>Make a plan</h2></div>
                </div>
                <div className="spot-filters" aria-label="Spot audience filter">
                  <button className={filter === 'all' ? 'active' : ''} type="button" onClick={() => setFilter('all')}>All</button>
                  <button className={filter === 'friends' ? 'active' : ''} type="button" onClick={() => setFilter('friends')}><IonIcon icon={lockClosed} /> Friends</button>
                  <button className={filter === 'community' ? 'active' : ''} type="button" onClick={() => setFilter('community')}><IonIcon icon={peopleOutline} /> Community</button>
                </div>
              </div>
              <div className="spot-feed-grid">
                {visibleSpots.map(spot => (
                  <article key={spot.id} className="spot-card">
                    <div className="spot-card-image">
                      <img src={spot.image} alt="" />
                      <span className={`audience-badge ${spot.audience}`}>
                        <IonIcon icon={spot.audience === 'friends' ? lockClosed : peopleOutline} />
                        {spot.audience === 'friends' ? 'Friends only' : 'Community'}
                      </span>
                      <span className="open-badge"><i /> Open</span>
                    </div>
                    <div className="spot-card-body">
                      <div className="athlete-line">
                        <span className="athlete-avatar">{spot.initials}</span>
                        <div><strong>{spot.host}</strong><span>{spot.mutuals} mutual connections</span></div>
                      </div>
                      {spot.goal && <span className="spot-goal">{spot.goal}</span>}
                      <h3>{spot.activity}</h3>
                      <div className="spot-details">
                        <span><IonIcon icon={locationOutline} /> {spot.venue}</span>
                        <div><span><IonIcon icon={calendarOutline} /> {spot.date}</span><span><IonIcon icon={timeOutline} /> {spot.time}</span></div>
                      </div>
                      <button
                        className={`spot-request ${requested.includes(spot.id) ? 'requested' : ''}`}
                        type="button"
                        onClick={() => requestSpot(spot.id)}
                        disabled={requested.includes(spot.id)}
                      >
                        <IonIcon icon={requested.includes(spot.id) ? checkmark : chatbubbleOutline} />
                        {requested.includes(spot.id) ? 'Request sent' : 'Spot me'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </main>
        </IonContent>
      </IonPage>
    </>
  );
};

export default FeedPage;
