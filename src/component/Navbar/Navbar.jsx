import React, { useEffect, useRef, useState } from "react";
import { FaEnvelope, FaBell, FaCaretDown } from "react-icons/fa";
import profilePic from "../../assets/profile.svg";
import Logo from "../../assets/Logo.jpg";
import classes from "./Navbar.module.css";
const Navbar = () => {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("currentUser"));
    if (storedUser) {
      setUser(storedUser);
    }

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    const result = window.confirm("Are you sure you want to logout ?");
    if (!result) return;
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    setUser(null);
    window.location.reload();
  };
  return (
     <div className={classes.navbar}>
      {/* Logo on the left */}
      <div className={classes.logoContainer}>
        <img src={Logo} alt="Logo" className={classes.logo} />
      </div>

      {/* User section */}
      <div className={classes.userSection}>
        {user && (
          <div className={classes.userPill} ref={dropdownRef}>
            <div
              className={classes.userInfo}
              onClick={() => setShowDropdown((prev) => !prev)}
            >
              <img
                className={classes.avatarSmall}
                src={profilePic}
                alt="Profile"
              />
              <span className={classes.userName}>{user.name}</span>
              <FaCaretDown className={classes.caret} />
            </div>

            {showDropdown && (
              <div className={classes.dropdownMenu}>
                <button onClick={handleLogout} className={classes.logoutBtn}>
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
