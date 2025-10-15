import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Auth.module.css";
import Logo from "../../assets/Logo.jpg";
import { toast } from "react-toastify";
import ImageCarousel from "../../component/ImageCarousel/ImageCarousel";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true); // toggle between login and register
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMatch, setPasswordMatch] = useState(true);
  const navigate = useNavigate();

  const resetForm = () => {
    setFullname("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setPasswordMatch(true);
  };

  const handleAuthSwitch = () => {
    setIsLogin((prev) => !prev);
    resetForm();
  };

  const submitHandler = (e) => {
    e.preventDefault();

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      // LOGIN
      const user = existingUsers.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        localStorage.setItem("token", "logged_in");
        localStorage.setItem("currentUser", JSON.stringify(user));
        toast.success("Login successful!", { position: "top-right" });
        navigate("/dashboard");
      } else {
        toast.error("Invalid email or password", { position: "top-right" });
      }
    } else {
      // REGISTER
      if (password !== confirmPassword) {
        setPasswordMatch(false);
        toast.error("Passwords do not match!", { position: "top-right" });
        return;
      }

      const userExists = existingUsers.some((u) => u.email === email);
      if (userExists) {
        toast.error("User already registered!", { position: "top-right" });
        return;
      }

      const newUser = { name: fullname, email, password };
      existingUsers.push(newUser);
      localStorage.setItem("users", JSON.stringify(existingUsers));
      toast.success("User registered successfully!", { position: "top-right" });
      setIsLogin(true);
      resetForm();
    }
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
    setPasswordMatch(password === e.target.value);
  };

  return (
    <div className={styles.fullWrapper}>
      <div className={styles.registerWrapper}>
        <div className={styles.leftSection}>
          <div className={styles.logo}>
            <span>Apple Rocket</span>
          </div>
          <div className={styles.imagePlaceholder}>
            <ImageCarousel />
          </div>
          <h3>Transform Your Shopping Experience with Next-Gen eCommerce</h3>
        </div>

        <div className={styles.rightSection}>
          <h2>{isLogin ? "Welcome Back!" : "Create an Account"}</h2>
          <form onSubmit={submitHandler} className={styles.form}>
            {!isLogin && (
              <>
                <label htmlFor="fullname">
                  Full name<span>*</span>
                </label>
                <input
                  type="text"
                  id="fullname"
                  placeholder="Full name"
                  value={fullname}
                  onChange={(e) => setFullname(e.target.value)}
                  required
                />
              </>
            )}

            <label htmlFor="email">
              Email Address<span>*</span>
            </label>
            <input
              type="email"
              id="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="password">
              Password<span>*</span>
            </label>
            <input
              type="password"
              id="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {!isLogin && (
              <>
                <label htmlFor="confirm-password">
                  Confirm Password<span>*</span>
                </label>
                <input
                  type="password"
                  id="confirm-password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={handleConfirmPasswordChange}
                  required
                />
                {!passwordMatch && (
                  <p className={styles.errorText}>Passwords do not match</p>
                )}
              </>
            )}

            <button type="submit" className={styles.registerBtn}>
              {isLogin ? "Login" : "Register"}
            </button>
          </form>
          <p className={styles.switchText}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <span onClick={handleAuthSwitch}>
              {isLogin ? "Register" : "Login"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
