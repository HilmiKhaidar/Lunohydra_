// Script to generate PWA icons
// This would typically be run during build process

const generatePWAIcons = () => {
  const sizes = [72, 96, 128, 144, 152, 192, 384, 512]
  
  // SVG icon template with Lunohydra branding
  const iconSVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FBBF24"/>
          <stop offset="100%" stop-color="#F59E0B"/>
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="64" fill="url(#gradient)"/>
      <path d="M256 64c23.467 0 42.667 19.2 42.667 42.667v170.666c0 23.467-19.2 42.667-42.667 42.667s-42.667-19.2-42.667-42.667V106.667c0-23.467 19.2-42.667 42.667-42.667zm138.667 170.667c0-70.613-57.387-128-128-128s-128 57.387-128 128c0 63.36 46.08 115.84 106.667 126.08V384H213.333v42.667h85.334V384h-53.334v-44.587c60.587-10.24 106.667-62.72 106.667-126.08z" 
            fill="white"/>
    </svg>
  `
  
  console.log('PWA Icons should be generated with the following SVG:')
  console.log(iconSVG)
  console.log('\nRequired sizes:', sizes.map(size => `${size}x${size}`).join(', '))
  
  return {
    svg: iconSVG,
    sizes: sizes
  }
}

export default generatePWAIcons