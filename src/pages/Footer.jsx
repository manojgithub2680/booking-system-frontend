import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4 text-center">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} Task Manager. All rights reserved.
      </p>
      <p>Manoj Kumar 9693380172</p>
      
    </footer>
  );
};

export default Footer;
