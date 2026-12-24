import { FormEvent, useState } from 'react';
import { IonButtons, IonContent, IonHeader, IonIcon, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { calendarOutline, checkmarkCircle, locationOutline, lockClosed, peopleOutline, personOutline } from 'ionicons/icons';
import NavMenu from './sidenav/NavMenu';
import './CreateSpot.css';

const CreateSpot = () => {
  const [audience, setAudience] = useState<'friends' | 'community'>('friends');
  const [created, setCreated] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setCreated(true);
  };

  return (
    <>
      <NavMenu />
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start"><IonMenuButton /></IonButtons>
            <IonTitle>Post a Spot</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <main className="page-shell create-spot-page">
            <header className="dashboard-heading">
              <div><span className="eyebrow">Find your spotter</span><h1>Make it happen.</h1><p>Post the three essentials. Find one person. Meet up.</p></div>
            </header>
            {created ? (
              <section className="spot-created glass-card">
                <span><IonIcon icon={checkmarkCircle} /></span>
                <h2>Your Spot is live.</h2>
                <p>Eligible people can now request to join. You choose the one person who gets the Spot.</p>
                <button className="primary-action" type="button" onClick={() => setCreated(false)}>Create another Spot</button>
              </section>
            ) : (
              <form className="create-spot-grid" onSubmit={submit}>
                <section className="spot-form-card glass-card">
                  <div className="step-heading"><span>01</span><div><h2>What are you doing?</h2><p>Choose the activity you want to share.</p></div></div>
                  <label htmlFor="activity">Activity</label>
                  <div className="icon-input"><IonIcon icon={peopleOutline} /><input id="activity" required placeholder="e.g. Leg day, 5K run, tennis" /></div>
                  <label htmlFor="goal">Goal or initiative <em>optional</em></label>
                  <input id="goal" placeholder="e.g. 5K prep, 30-day streak" />

                  <div className="step-heading"><span>02</span><div><h2>Where and when?</h2><p>Keep it specific enough to meet.</p></div></div>
                  <label htmlFor="venue">Gym or venue</label>
                  <div className="icon-input"><IonIcon icon={locationOutline} /><input id="venue" required placeholder="Search a gym or venue" /></div>
                  <div className="field-row">
                    <div><label htmlFor="date">Date</label><input id="date" type="date" required /></div>
                    <div><label htmlFor="time">Start time</label><input id="time" type="time" required /></div>
                  </div>
                </section>

                <aside className="spot-audience-card glass-card">
                  <div className="step-heading"><span>03</span><div><h2>Who can see it?</h2><p>You are in control.</p></div></div>
                  <button className={`audience-option ${audience === 'friends' ? 'selected' : ''}`} type="button" onClick={() => setAudience('friends')}>
                    <span><IonIcon icon={lockClosed} /></span><div><strong>Friends only</strong><p>Share with people you already know.</p></div>
                  </button>
                  <button className={`audience-option ${audience === 'community' ? 'selected' : ''}`} type="button" onClick={() => setAudience('community')}>
                    <span><IonIcon icon={peopleOutline} /></span><div><strong>Community</strong><p>Let eligible local athletes request this Spot.</p></div>
                  </button>
                  <div className="spot-capacity">
                    <IonIcon icon={personOutline} /><div><strong>1 spotter</strong><span>SpotMe v1 keeps every Spot 1-on-1.</span></div>
                  </div>
                  <button className="primary-action" type="submit">Post Spot</button>
                  <p className="privacy-note"><IonIcon icon={calendarOutline} /> A private Spot chat opens only after you confirm a match.</p>
                </aside>
              </form>
            )}
          </main>
        </IonContent>
      </IonPage>
    </>
  );
};

export default CreateSpot;
