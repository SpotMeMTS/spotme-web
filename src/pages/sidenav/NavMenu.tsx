import {
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { homeOutline, logOutOutline, peopleOutline, personOutline, searchOutline, settingsOutline } from 'ionicons/icons';
import { useEffect, useState } from 'react';
import { userGetInfo } from '../../utils/services/userServices';
import './NavMenu.css';

interface UserProfile {
  username?: string;
  id?: string | number;
  email?: string;
}

const NavMenu = () => {
  const [userProf, setUserProf] = useState<UserProfile>({});

  useEffect(() => {
    if (import.meta.env.DEV && localStorage.getItem('token') === 'local-dev-token') {
      const savedProfile = localStorage.getItem('userProfData');
      if (savedProfile) {
        try {
          setUserProf(JSON.parse(savedProfile));
        } catch (error) {
          console.error('Unable to parse local test profile.', error);
        }
      }
      return;
    }
    userGetInfo()
      .then(({ data }) => {
        localStorage.setItem('userProfData', data.access_token || JSON.stringify(data));
        setUserProf(data);
      })
      .catch(error => {
        if (error.response?.status >= 400 && error.response?.status < 500) {
          console.error(error.response.data.message);
        }
      });
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userProfData');
    window.location.href = '/Login';
  };

  return (
    <IonMenu contentId="main-content">
      <IonHeader>
        <IonToolbar>
          <IonTitle>
            <span className="spot-logo"><span className="spot-logo-mark">S</span>spotme</span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="menu-profile">
          <span className="menu-avatar">{(userProf.username || 'SP').slice(0, 2).toUpperCase()}</span>
          <div><strong>{userProf.username || 'SpotMe athlete'}</strong><span>{userProf.email || 'Ready for the next session'}</span></div>
        </div>
        <IonList className="menu-list">
          <IonItem routerLink="/Home2"><IonIcon icon={homeOutline} slot="start" /><IonLabel>Home</IonLabel></IonItem>
          <IonItem routerLink="/profile"><IonIcon icon={personOutline} slot="start" /><IonLabel>Profile</IonLabel></IonItem>
          <IonItem routerLink="/Friends"><IonIcon icon={peopleOutline} slot="start" /><IonLabel>Friends</IonLabel></IonItem>
          <IonItem routerLink="/search"><IonIcon icon={searchOutline} slot="start" /><IonLabel>Discover</IonLabel></IonItem>
          <IonItem><IonIcon icon={settingsOutline} slot="start" /><IonLabel>Settings</IonLabel></IonItem>
        </IonList>
        <button className="menu-logout" type="button" onClick={logout}>
          <IonIcon icon={logOutOutline} /> Sign out
        </button>
      </IonContent>
    </IonMenu>
  );
};

export default NavMenu;
