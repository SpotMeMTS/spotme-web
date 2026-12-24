import { IonButtons, IonContent, IonHeader, IonIcon, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { checkmark, personAddOutline } from 'ionicons/icons';
import NavMenu from '../sidenav/NavMenu';
import './Friends.css';

const people = [
  { name: 'Maya Chen', initials: 'MC', detail: '5 workouts this week', status: 'Training now' },
  { name: 'Jordan Brooks', initials: 'JB', detail: 'Strength · 3 day streak', status: '12 min ago' },
  { name: 'Alex Rivera', initials: 'AR', detail: 'Running · 5 day streak', status: '1 hr ago' },
  { name: 'Nina Patel', initials: 'NP', detail: 'Mobility · 2 day streak', status: 'Yesterday' },
  { name: 'Theo Wilson', initials: 'TW', detail: 'Cycling · 4 day streak', status: 'Yesterday' },
];

const Friends = () => (
  <>
    <NavMenu />
    <IonPage id="main-content">
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start"><IonMenuButton /></IonButtons>
          <IonTitle>Friends</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <main className="page-shell">
          <header className="dashboard-heading">
            <div><span className="eyebrow">Your training circle</span><h1>Better with your crew.</h1><p>Keep each other moving, one session at a time.</p></div>
            <button className="primary-action" type="button"><IonIcon icon={personAddOutline} /> Add friend</button>
          </header>
          <section className="friends-highlight glass-card">
            <div><span className="eyebrow">Friends make plans happen</span><h2>Your trusted circle</h2><p>Friend-only Spots stay inside this group. Open a Spot when you need a reliable training partner.</p></div>
            <div className="friend-stack">{people.slice(0, 4).map(person => <span key={person.initials}>{person.initials}</span>)}<strong>+3</strong></div>
          </section>
          <div className="section-heading"><div><span className="eyebrow">Training together</span><h2>Friends</h2></div><span className="friends-count">{people.length} connections</span></div>
          <section className="friend-list">
            {people.map(person => (
              <article className="friend-row glass-card" key={person.name}>
                <span className="friend-avatar">{person.initials}</span>
                <div className="friend-info"><h3>{person.name}</h3><p>{person.detail}</p></div>
                <span className="friend-status"><i />{person.status}</span>
                <button className="friend-kudos" type="button"><IonIcon icon={checkmark} /> Connected</button>
              </article>
            ))}
          </section>
        </main>
      </IonContent>
    </IonPage>
  </>
);

export default Friends;
