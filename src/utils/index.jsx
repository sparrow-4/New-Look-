export const getRandomBG = () => {
  const colors = [
    "#FF6B6B", // red coral
    "#6BCB77", // fresh green
    "#4D96FF", // vibrant blue
    
    "#FF7F50", // coral orange
    "#845EC2", // purple
    "#FF9671", // peach
    "#00C9A7", // teal
 
    "#FF6F91", // pink
    "#2C73D2", // royal blue
    "#008080", // teal dark
    "#FFB347", // warm orange
    "#6A0572", // deep violet
  ];
  
  const color = colors[Math.floor(Math.random() * colors.length)];
  return color; // ✅ return the actual color
};
 