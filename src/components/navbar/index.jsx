import React, { useState, useEffect } from "react";
import { FaBars, FaGithub } from 'react-icons/fa';
import { NavLink, useLocation } from 'react-router-dom';
import { HiX } from 'react-icons/hi';
import './styles.css';

const data = [
    { label: 'HOME', to: '/' },
    { label: 'ABOUT', to: '/about' },
    { label: 'RESUME', to: '/resume' },
    { label: 'SKILLS', to: '/skills' },
    { label: 'PORTFOLIO', to: '/portfolio' },
    { label: 'CONTACT', to: '/contact' },
];

const Navbar = () => {
    const [toggleIcon, setToggleIcon] = useState(false);
    const location = useLocation(); // To track location changes

    // Handle toggle click
    const handleToggleIcon = () => {
        setToggleIcon(!toggleIcon);
    };

    // Close menu on link click (for mobile view)
    const closeMenu = () => {
        setToggleIcon(false);
    };

    // Reset the toggle state when the route changes (e.g., navigating to a different page)
    useEffect(() => {
        setToggleIcon(false); // Reset the toggle state when navigating to a new page
    }, [location]); // This effect runs every time the location (route) changes

    return (
        <div className="navbar">
            <div className="navbar_container">
                <NavLink to={'/'} className="navbar_container_logo">
                    <span className="navbar_container_logo_icon">{"<>"}</span>
                    <span className="navbar_container_logo_text">Sachin<span>.dev</span></span>
                </NavLink>
                <ul className={`navbar_container_menu ${toggleIcon ? 'active' : ''}`}>
                    {data.map((item, key) => (
                        <li key={key} className="navbar_container_menu_item">
                            <NavLink
                                className={({ isActive }) =>
                                    `navbar_container_menu_item_links ${isActive ? 'is-active' : ''}`
                                }
                                to={item.to}
                                onClick={closeMenu}  // Close the menu when a link is clicked
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                    <li className="navbar_container_menu_item navbar_container_menu_item-social">
                        <a
                            href="https://github.com/Sachink34566"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub profile"
                        >
                            <FaGithub size={20} />
                        </a>
                    </li>
                </ul>
                <div className="nav-icon" onClick={handleToggleIcon}>
                    {toggleIcon ? <HiX size={28} /> : <FaBars size={24} />}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
