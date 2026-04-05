import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ 
  size = 'md', 
  asLink = true
}) { 
  const sizes = { 
    xs:  { height: '22px' }, 
    sm:  { height: '28px' }, 
    md:  { height: '44px' }, 
    lg:  { height: '56px' }, 
    xl:  { height: '72px' }, 
    footer: { width: '140px' }
  }; 

  const imgStyle = { 
    height: sizes[size].height || 'auto', 
    width: sizes[size].width || 'auto', 
    display: 'block', 
    objectFit: 'contain', 
    maxWidth: '100%',
  }; 

  const img = ( 
    <img 
      src="/travelsaathi_transparent.png" 
      alt="TravelSaathi" 
      style={imgStyle} 
      draggable={false} 
    /> 
  ); 

  if (!asLink) return img; 

  return ( 
    <Link 
      to="/" 
      style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        textDecoration: 'none', 
      }} 
    > 
      {img} 
    </Link> 
  ); 
} 
