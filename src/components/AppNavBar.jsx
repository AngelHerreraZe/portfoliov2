import React from 'react';
import { motion } from 'framer-motion';

const AppNavBar = () => {
    return (
        <motion.nav
            className='nav-bar'
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 0.84, 0.44, 1] }}
        >
            <ul className='nav-content'>
                <li><a href='#top' className='nav-brand'>Angel Herrera</a></li>
                <li><a href='#proyectos'>Proyectos</a></li>
                <li><a href='#stack'>Stack</a></li>
                <li><a href='#contacto'>Contacto</a></li>
            </ul>
        </motion.nav>
    );
};

export default AppNavBar;
