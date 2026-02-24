import React from 'react'
import { useState, useRef,useEffect} from "react";
import { FiUser, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const Header = () => {

    const [showDropdown, setShowDropdown] = useState(false);
    const dropdownRef = useRef(null);

    const navigate = useNavigate();

    const handleLogout = () => {
      localStorage.removeItem("role");
      navigate("/");
    };

      useEffect(() => {
        function handleClickOutside(e) {
          if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
            setShowDropdown(false);
          }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
      }, []);


  return (
          <header className="dash-header">
            <div className="brand">
              <div className="logo">GC</div>
              <span>GreenCubes</span>
            </div>
    
            <div className="header-right">
              <input type="text" placeholder="Search..." />
              <div
                className="profile"
                onClick={() => setShowDropdown(!showDropdown)}
                ref={dropdownRef}
              >
                <div className="avatar">M</div>
                <span>Meet</span>
    
                {showDropdown && (
                  <div className="profile-dropdown">
                    <div className="dropdown-item">
                      <FiUser className="dropdown-icon" />
                      <span>My Profile</span>
                    </div>
    
                    <div className="dropdown-item signout" onClick={handleLogout}>
                      <FiLogOut className="dropdown-icon" />
                      <span>Sign Out</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>
  )
}

export default Header