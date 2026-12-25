import styles from "./SignUpForm.module.css";

function SignUpForm({onSubmit}) {
    const handleSubmit = (event) => {
        event.preventDefault();

        const form = event.currentTarget;
        const username = form.elements.username.value.trim();
        const email = form.elements.email.value.trim();

        onSubmit({username, email});
        form.reset()
    }

  return (
    <>
      <h2 className={styles.title}>Sign Up</h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Username
          <input
            className={styles.input}
            type="text"
            name="username"
            placeholder="Username"
            required
          />
        </label>

        <label className={styles.label}>
          E-Mail
          <input
            className={styles.input}
            type="email"
            name="email"
            placeholder="E-Mail"
            required
          />
        </label>

        <label className={styles.label}>
          Password
          <input
            className={styles.input}
            type="password"
            name="password"
            placeholder="Password"
            required
          />
        </label>

        <button className={styles.button} type="submit">
          Sign up
        </button>
      </form>

      <p className={styles.text}>
        Already have an account? <span className={styles.link}>Log In</span>
      </p>
    </>
  );
}

export default SignUpForm;
