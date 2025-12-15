import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/Button'; 
import ErrorMessage from '../components/ErrorMessage';
import styles from './Auth.module.css';

function LoginPage() {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string().required('Required'),
    }),
    onSubmit: (values) => {
      console.log("Користувач ввів ось це:", values);
      localStorage.setItem('user', JSON.stringify({ email: values.email }));
      navigate('/catalog');
    },
  });

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h1>Sign in</h1>
        
        <form onSubmit={formik.handleSubmit} className={styles.form}>
          
          <div className={styles.formGroup}>
            <input
              name="email"
              type="email"
              placeholder="E-mail"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
            />
             {formik.touched.email && formik.errors.email ? <ErrorMessage message={formik.errors.email} /> : null}
          </div>

          <div className={styles.formGroup}>
            <input
              name="password"
              type="password"
              placeholder="Password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
            />
             {formik.touched.password && formik.errors.password ? <ErrorMessage message={formik.errors.password} /> : null}
          </div>

          <div className={styles.footer}>
             <span>Not a member? <Link to="/signup">Sign up</Link></span>
             
             <Button type="submit" className={styles.submitBtn}>
                LOG IN ME
             </Button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default LoginPage;