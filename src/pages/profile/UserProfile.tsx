import { IonButtons, IonContent, IonHeader, IonIcon, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { barbellOutline, calendarOutline, flame, heartOutline, personAddOutline, settingsOutline, timerOutline } from 'ionicons/icons';
import NavMenu from '../sidenav/NavMenu';
import './UserProfile.css';

const activity = [
  { name: 'Full body power', date: 'Today', duration: 52, calories: 418, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Tempo run', date: 'Yesterday', duration: 38, calories: 346, image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1000&q=85' },
  { name: 'Mobility reset', date: '2 days ago', duration: 25, calories: 164, image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1000&q=85' },
];

const UserProfilePage: React.FC = () => (
  <>
    <NavMenu />
    <IonPage id="main-content">
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start"><IonMenuButton /></IonButtons>
          <IonTitle>Profile</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <main className="page-shell profile-page">
          <section className="profile-hero glass-card">
            <div className="profile-cover" />
            <div className="profile-content">
              <div className="profile-avatar">TE<span /></div>
              <div className="profile-identity">
                <span className="eyebrow">Consistency in motion</span>
                <h1>Test Athlete</h1>
                <p>@testathlete · Training in Austin, TX</p>
              </div>
              <div className="profile-actions">
                <button className="ghost-action" type="button"><IonIcon icon={personAddOutline} /> Follow</button>
                <button className="round-button settings-button" type="button" aria-label="Profile settings"><IonIcon icon={settingsOutline} /></button>
              </div>
              <div className="profile-stats">
                <div><strong>124</strong><span>Workouts</span></div>
                <div><strong>18</strong><span>Day streak</span></div>
                <div><strong>1.2k</strong><span>Followers</span></div>
                <div><strong>842</strong><span>Following</span></div>
              </div>
            </div>
          </section>

          <div className="profile-layout">
            <section className="profile-main">
              <div className="section-heading"><div><span className="eyebrow">Recent work</span><h2>Activity</h2></div></div>
              <div className="profile-feed">
                {activity.map(item => (
                  <article className="profile-activity" key={item.name}>
                    <img src={item.image} alt="" />
                    <div className="profile-activity-copy">
                      <span>{item.date}</span>
                      <h3>{item.name}</h3>
                      <div><span><IonIcon icon={timerOutline} /> {item.duration} min</span><span><IonIcon icon={flame} /> {item.calories} kcal</span></div>
                    </div>
                    <button type="button" aria-label="Give kudos"><IonIcon icon={heartOutline} /></button>
                  </article>
                ))}
              </div>
            </section>
            <aside className="profile-aside">
              <section className="profile-insight glass-card">
                <span className="eyebrow">December</span>
                <h3>Training pulse</h3>
                <div className="mini-chart">
                  {[35, 58, 42, 76, 62, 88, 68].map((height, index) => <i key={index} style={{ height: `${height}%` }} className={index === 5 ? 'peak' : ''} />)}
                </div>
                <p><strong>+14%</strong> volume from last month</p>
              </section>
              <section className="profile-insight glass-card">
                <div className="insight-icon"><IonIcon icon={barbellOutline} /></div>
                <span className="eyebrow">Current plan</span>
                <h3>Build strength</h3>
                <p>Week 4 of 8 · 3 sessions left</p>
                <button className="primary-action" type="button"><IonIcon icon={calendarOutline} /> View routine</button>
              </section>
            </aside>
          </div>
        </main>
      </IonContent>
    </IonPage>
  </>
);

export default UserProfilePage;
