import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/Button';
import ErrorMessage from '../components/ErrorMessage';
import styles from './Auth.module.css'; 

function SignUpPage() {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    username: Yup.string().required('Username is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6, 'Password must be at least 6 chars').required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match') 
      .required('Confirm password is required'),
  });

  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validationSchema,
    onSubmit: (values) => {
      localStorage.setItem('user', JSON.stringify({ email: values.email, username: values.username }));
        navigate('/catalog');
    },
  });

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h1>Register new account</h1>
        <form onSubmit={formik.handleSubmit} className={styles.form}>
          
          <div className={styles.formGroup}>
            <input
              name="username"
              placeholder="Username"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.username}
            />
            {formik.touched.username && formik.errors.username ? <ErrorMessage message={formik.errors.username} /> : null}
          </div>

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

          <div className={styles.formGroup}>
            <input
              name="confirmPassword"
              type="password"
              placeholder="Retype password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.confirmPassword}
            />
            {formik.touched.confirmPassword && formik.errors.confirmPassword ? <ErrorMessage message={formik.errors.confirmPassword} /> : null}
          </div>

          <div className={styles.footer}>
            <span>Already a member? <Link to="/login">Log in</Link></span>
            <Button type="submit" className={styles.submitBtn}>SIGN ME UP</Button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default SignUpPage;