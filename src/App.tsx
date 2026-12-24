import { Redirect, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import {
  add,
  barbellOutline,
  homeOutline,
  peopleOutline,
  searchOutline,
} from 'ionicons/icons';
import Home from './pages/home/Home';
import Home2 from './pages/home/Home2';
import Friends from './pages/friends/Friends';
import Login from './pages/login/Login';
import SignUp from './pages/login/SignUp';
import Tab2 from './pages/Tab2';
import Search from './pages/search/Search';
import Profile from './pages/profile/UserProfile';
import CreateSpot from './pages/CreateSpot';
import setAuthToken from './utils/setAuthToken';
import ThemeToggle from './components/ThemeToggle';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    setToken(storedToken);
    if (storedToken) {
      setAuthToken(storedToken);
    }
  }, []);

  return (
    <IonApp>
      <ThemeToggle />
      <IonReactRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/Login"><Login /></Route>
            <Route exact path="/SignUp"><SignUp /></Route>
            <Route exact path="/Home"><Home /></Route>
            <Route exact path="/Home2"><Home2 /></Route>
            <Route exact path="/Friends"><Friends /></Route>
            <Route exact path="/tab2"><Tab2 /></Route>
            <Route exact path="/create"><CreateSpot /></Route>
            <Route path="/profile"><Profile /></Route>
            <Route exact path="/search"><Search /></Route>
            <Route exact path="/"><Redirect to={token ? '/Home2' : '/Login'} /></Route>
          </IonRouterOutlet>
          {token && (
            <IonTabBar slot="bottom">
              <IonTabButton tab="home" href="/Home2">
                <IonIcon aria-hidden="true" icon={homeOutline} />
                <IonLabel>Home</IonLabel>
              </IonTabButton>
              <IonTabButton tab="routines" href="/tab2">
                <IonIcon aria-hidden="true" icon={barbellOutline} />
                <IonLabel>My Spots</IonLabel>
              </IonTabButton>
              <IonTabButton tab="create" href="/create">
                <IonIcon aria-hidden="true" icon={add} />
                <IonLabel>Post Spot</IonLabel>
              </IonTabButton>
              <IonTabButton tab="search" href="/search">
                <IonIcon aria-hidden="true" icon={searchOutline} />
                <IonLabel>Search</IonLabel>
              </IonTabButton>
              <IonTabButton tab="friends" href="/Friends">
                <IonIcon aria-hidden="true" icon={peopleOutline} />
                <IonLabel>Friends</IonLabel>
              </IonTabButton>
            </IonTabBar>
          )}
        </IonTabs>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
