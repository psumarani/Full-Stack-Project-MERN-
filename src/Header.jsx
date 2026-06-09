import React from 'react'
import  "./App.css";

function Header() {
    return (
        <div>
            <nav className='navbar'>
                <a href="/" className='navlinks'>Home</a>
                <a href="/service" className='navlinks'>Service</a>
                <a href="/blog" className='navlinks'>Blog</a>
                <a href="/login" className='navlinks'>Login</a>
                <a href="/create-enquiry" className='navlinks'>Enquiry</a>
                <a href="/todo" className='navlinks'>Todo App</a>
                <a href="/cart" className='navlinks'>Cart</a>
            </nav>
        </div>
    )
}

export default Header
