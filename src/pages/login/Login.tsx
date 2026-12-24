import { IonContent, IonIcon, IonPage, useIonRouter } from '@ionic/react';
import { arrowForward, barbell, checkmarkCircle, pulse } from 'ionicons/icons';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { userLogin } from '../../utils/services/userServices';
import './Login.css';

const Login = () => {
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useIonRouter();

  const onSubmit = async (formData: unknown) => {
    setIsLoading(true);
    setFormError('');
    const credentials = formData as { email?: string; password?: string };
    if (import.meta.env.DEV && credentials.email === 'test@test.com' && credentials.password === 'test') {
      localStorage.setItem('token', 'local-dev-token');
      localStorage.setItem('userProfData', JSON.stringify({
        id: 'local-user',
        username: 'test',
        email: 'test@test.com',
      }));
      navigate.push('/Home2', 'root', 'replace');
      window.location.reload();
      return;
    }
    try {
      const { data } = await userLogin(formData);
      localStorage.setItem('token', data.access_token);
      navigate.push('/Home2', 'root', 'replace');
      window.location.reload();
    } catch (err: any) {
      if (err.response && err.response.status < 500 && err.response.status >= 400) {
        setFormError(err.response.data.message);
      } else {
        setFormError('We could not sign you in. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent>
        <main className="auth-page">
          <section className="auth-pitch" aria-label="SpotMe introduction">
            <a className="spot-logo" href="/Login">
              <span className="spot-logo-mark">S</span>
              spotme
            </a>
            <div className="auth-pitch-copy">
              <span className="eyebrow">Train together. Go further.</span>
              <h1>Your strongest self starts with your <em>spot.</em></h1>
              <p>Post when and where you want to train, connect with one person, and make the meetup happen.</p>
            </div>
            <div className="auth-proof">
              <div><IonIcon icon={barbell} /><strong>Build</strong><span>routines that fit</span></div>
              <div><IonIcon icon={pulse} /><strong>Track</strong><span>every session</span></div>
              <div><IonIcon icon={checkmarkCircle} /><strong>Grow</strong><span>with your crew</span></div>
            </div>
          </section>

          <section className="auth-form-side">
            <div className="auth-form-wrap">
              <span className="eyebrow">Welcome back</span>
              <h2>Ready for your next rep?</h2>
              <p className="auth-form-intro">Sign in to pick up where you left off.</p>
              <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  {...register('email', { required: 'Enter your email address' })}
                />
                {errors.email && <span className="field-error">{errors.email.message as string}</span>}

                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  {...register('password', { required: 'Enter your password', minLength: 3 })}
                />
                {errors.password && <span className="field-error">Enter a password with at least 3 characters.</span>}
                {formError && <div className="form-alert" role="alert">{formError}</div>}

                <button className="auth-submit" type="submit" disabled={isLoading}>
                  {isLoading ? 'Signing in...' : 'Sign in'}
                  <IonIcon icon={arrowForward} />
                </button>
              </form>
              <p className="auth-switch">New to SpotMe? <a href="/SignUp">Create an account</a></p>
            </div>
          </section>
        </main>
      </IonContent>
    </IonPage>
  );
};

export default Login;
