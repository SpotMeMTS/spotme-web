import {
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonPage,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { barbellOutline, businessOutline, locationOutline, peopleOutline, searchOutline, sparklesOutline } from 'ionicons/icons';
import { useState } from 'react';
import NavMenu from '../sidenav/NavMenu';
import './Search.css';

const categories = [
  { value: 'people', label: 'People', icon: peopleOutline, title: 'Find your training people', description: 'Search athletes, coaches, and friends.' },
  { value: 'gyms', label: 'Gyms', icon: businessOutline, title: 'Find your next gym', description: 'Explore training spaces near and far.' },
  { value: 'spots', label: 'Open Spots', icon: locationOutline, title: 'Find a Spot you can join', description: 'Browse nearby sessions by activity, venue, and time.' },
  { value: 'community', label: 'Community', icon: sparklesOutline, title: 'Join the conversation', description: 'Find communities and shared challenges.' },
];

const Search = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(categories[0]);

  return (
    <>
      <NavMenu />
      <IonPage id="main-content">
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start"><IonMenuButton /></IonButtons>
            <IonTitle>Discover</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent>
          <main className="page-shell search-page">
            <header className="search-hero">
              <span className="eyebrow">Find your next move</span>
              <h1>There is more to explore.</h1>
              <IonSearchbar
                value={search}
                placeholder="Search people, gyms, open Spots..."
                showClearButton="focus"
                onIonInput={event => setSearch(event.detail.value || '')}
                searchIcon={searchOutline}
              />
            </header>
            <nav className="search-categories" aria-label="Search categories">
              {categories.map(item => (
                <button
                  key={item.value}
                  className={category.value === item.value ? 'active' : ''}
                  type="button"
                  onClick={() => setCategory(item)}
                >
                  <IonIcon icon={item.icon} /> {item.label}
                </button>
              ))}
            </nav>
            <section className="search-results glass-card">
              <div className="search-result-icon"><IonIcon icon={category.icon} /></div>
              <div>
                <span className="eyebrow">{category.label}</span>
                <h2>{search ? `Results for “${search}”` : category.title}</h2>
                <p>{search ? `Search for ${category.label.toLowerCase()} matching your query.` : category.description}</p>
              </div>
              <div className="search-suggestions">
                {search ? (
                  <span><IonIcon icon={searchOutline} /> Ready to search “{search}” in {category.label}</span>
                ) : (
                  <><span><IonIcon icon={barbellOutline} /> Strength training</span><span><IonIcon icon={locationOutline} /> Near you</span><span><IonIcon icon={peopleOutline} /> Trending people</span></>
                )}
              </div>
            </section>
          </main>
        </IonContent>
      </IonPage>
    </>
  );
};

export default Search;
