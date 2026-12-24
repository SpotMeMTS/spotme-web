import { IonContent, IonIcon, IonPage, useIonRouter } from '@ionic/react';
import { arrowForward, checkmark } from 'ionicons/icons';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { signup } from '../../utils/services/userServices';
import './Login.css';

const SignUp = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const navigate = useIonRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (formData: unknown) => {
    setIsLoading(true);
    setFormError('');
    try {
      const { data } = await signup(formData);
      localStorage.setItem('token', data.access_token);
      navigate.push('/Home2', 'root', 'replace');
      window.location.reload();
    } catch (err: any) {
      if (err.response && err.response.status < 500 && err.response.status >= 400) {
        setFormError(err.response.data.message);
      } else {
        setFormError('We could not create your account. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent>
        <main className="auth-page auth-page-signup">
          <section className="auth-pitch" aria-label="SpotMe benefits">
            <a className="spot-logo" href="/Login">
              <span className="spot-logo-mark">S</span>
              spotme
            </a>
            <div className="auth-pitch-copy">
              <span className="eyebrow">Your people. Your pace.</span>
              <h1>Make progress that feels <em>personal.</em></h1>
              <p>Join a training community built around consistency, not comparison.</p>
            </div>
            <div className="signup-benefits">
              <p><IonIcon icon={checkmark} /> Post a 1-on-1 Spot in under 30 seconds</p>
              <p><IonIcon icon={checkmark} /> Share with friends or your local community</p>
              <p><IonIcon icon={checkmark} /> Confirm a partner and coordinate privately</p>
            </div>
          </section>

          <section className="auth-form-side">
            <div className="auth-form-wrap">
              <span className="eyebrow">Join the movement</span>
              <h2>Create your account</h2>
              <p className="auth-form-intro">A stronger routine starts here.</p>
              <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                <div className="field-row">
                  <div>
                    <label htmlFor="first_name">First name</label>
                    <input id="first_name" type="text" autoComplete="given-name" placeholder="Sam" {...register('firstname', { required: true })} />
                  </div>
                  <div>
                    <label htmlFor="last_name">Last name</label>
                    <input id="last_name" type="text" autoComplete="family-name" placeholder="Taylor" {...register('lastname', { required: true })} />
                  </div>
                </div>
                {(errors.firstname || errors.lastname) && <span className="field-error">Enter your full name.</span>}

                <label htmlFor="email">Email address</label>
                <input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register('email', { required: true })} />
                {errors.email && <span className="field-error">Enter a valid email address.</span>}

                <label htmlFor="password">Password</label>
                <input id="password" type="password" autoComplete="new-password" placeholder="At least 3 characters" {...register('password', { required: true, minLength: 3 })} />
                {errors.password && <span className="field-error">Password must have at least 3 characters.</span>}
                {formError && <div className="form-alert" role="alert">{formError}</div>}

                <button className="auth-submit" type="submit" disabled={isLoading}>
                  {isLoading ? 'Creating account...' : 'Create account'}
                  <IonIcon icon={arrowForward} />
                </button>
              </form>
              <p className="auth-switch">Already a member? <a href="/Login">Sign in</a></p>
            </div>
          </section>
        </main>
      </IonContent>
    </IonPage>
  );
};

export default SignUp;
