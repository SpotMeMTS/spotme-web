import { IonButtons, IonContent, IonHeader, IonIcon, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { add, calendarOutline, chatbubbleOutline, chevronForward, locationOutline, peopleOutline } from 'ionicons/icons';
import NavMenu from './sidenav/NavMenu';
import './Tab2.css';

const routines = [
  { title: 'Push with purpose', meta: 'Fitness Connection · Today, 6:30 PM', level: '3 requests', sessions: 3, accent: 'lime', status: 'Open' },
  { title: 'Saturday trail run', meta: 'Watters Creek · Sat, 8:00 AM', level: 'Confirmed with Jordan', sessions: 1, accent: 'orange', status: 'Matched' },
  { title: 'Mobility reset', meta: 'Oak Point Park · Sun, 9:00 AM', level: 'Friends only', sessions: 0, accent: 'blue', status: 'Open' },
];

const Tab2: React.FC = () => {
  return (
    <>
      <NavMenu />
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start"><IonMenuButton /></IonButtons>
            <IonTitle>My Spots</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <main className="page-shell routines-page">
            <header className="dashboard-heading">
              <div>
                <span className="eyebrow">Plans in motion</span>
                <h1>Your Spots, all in one place.</h1>
                <p>Review requests, confirm a spotter, and make the meetup happen.</p>
              </div>
              <button className="primary-action" type="button" onClick={() => window.location.href = '/create'}><IonIcon icon={add} /> Post Spot</button>
            </header>
            <section className="routine-summary glass-card">
              <div><IonIcon icon={calendarOutline} /><span><strong>3</strong> upcoming Spots</span></div>
              <div><IonIcon icon={peopleOutline} /><span><strong>4</strong> pending requests</span></div>
              <div><IonIcon icon={chatbubbleOutline} /><span><strong>1</strong> active chat</span></div>
            </section>
            <section className="routine-list">
              <div className="section-heading"><div><span className="eyebrow">Posted by you</span><h2>Upcoming Spots</h2></div></div>
              {routines.map((routine, index) => (
                <article className="routine-card glass-card" key={routine.title}>
                  <div className={`routine-number routine-${routine.accent}`}>{String(index + 1).padStart(2, '0')}</div>
                  <div className="routine-copy"><span>{routine.status} · {routine.level}</span><h3>{routine.title}</h3><p><IonIcon icon={locationOutline} /> {routine.meta}</p></div>
                  <div className="routine-progress"><strong>{routine.sessions}</strong><span>requests</span></div>
                  <button className="round-button" type="button" aria-label={`Open ${routine.title}`}><IonIcon icon={chevronForward} /></button>
                </article>
              ))}
            </section>
          </main>
        </IonContent>
      </IonPage>
    </>
  );
};

export default Tab2;
