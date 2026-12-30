import React from 'react'

import { NavLink } from 'react-router-dom'
const Header = () => {
    return (
        <div>
            <NavLink to="/home">Welcome to my website</NavLink>
            <br />
            <NavLink to="/about">This is a sample React Router program.</NavLink>
        </div>
    )
}

export default Header
