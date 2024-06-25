/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brown colors
        'dark-wood': "#3f251a",           // A deep brown reminiscent of wood.
        'mahogany-brown': '#541f1f',      // Deep reddish-brown.
        'wood-brown': '#7e5e52',          // A rich brown hue.
        'hinoki-wood': '#fff8e7',         // Light beige with a hint of wood tone.
        'terra-cotta': '#bf8065',         // Terra cotta shade.

        // Pink colors
        'crimson-blush': '#ec275f',       // Vibrant pinkish-red.
        'flamingo-pink': '#f15477',       // Lively and bright pink.
        'rosewater-pink': '#ffa7a6',      // Soft and delicate pink.
        'sakura-pink': '#f8b3bb',         // Gentle, not-too-bright pink.

        // Other colors
        'autumn-terra': '#C76467',        // Warm terra cotta shade.
        'off-white': '#fefefe',           // A soft off-white color.
        'warm-vanilla': '#f2e8da',        // Soft, creamy beige evoking warmth and tranquility.
      },
      fontFamily: {
        'body': ['SawarabiMincho-Regular', 'sans-serif'],
        'thin': ['NotoSansJP-Thin', 'sans-serif'],
        'extraLight': ['NotoSansJP-ExtraLight', 'sans-serif'],
        'light': ['NotoSansJP-Light', 'sans-serif'],
        'regular': ['NotoSansJP-Regular', 'sans-serif'],
        'medium': ['NotoSansJP-Medium', 'sans-serif'],
        'semiBold': ['NotoSansJP-SemiBold', 'sans-serif'],
        'bold': ['NotoSansJP-Bold', 'sans-serif'],
        'extraBold': ['NotoSansJP-ExtraBold', 'sans-serif'],
        'black': ['NotoSansJP-Black', 'sans-serif'],
      },
      fontWeight: {
        thin: '100',
        extraLight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semiBold: '600',
        bold: '700',
        extraBold: '800',
        black: '900',
      },
      letterSpacing: {
        tighter: '-0.05em',   // Decrease if more negative spacing is needed
        superTight: '-0.08em' // Example of a custom tighter spacing
      },
      backgroundImage: {
        'hero-pattern': "url('/images/cream-smooth-textured-paper-background.jpg')",
        'sushi-menu': "url('/images/sushi-menu.jpg')",
        'teppanyaki-menu': "url('/images/teppanyaki-menu.jpg')",
        'atmosphere-1': "url('/images/sfeerfoto-1.jpg')",
        'atmosphere-2': "url('/images/sfeerfoto-2.jpg')",
        'atmosphere-3': "url('/images/sfeerfoto-3.jpg')",
        'atmosphere-4': "url('/images/sfeerfoto-4.png')",
        'gallery-image-1': "url('/images/gallery-image-1.jpg')",
        'gallery-image-2': "url('/images/gallery-image-2.jpg')",
        'gallery-image-3': "url('/images/gallery-image-3.png')",
      },
      transitionProperty: {
        'size': 'font-size'
      }
    },
  },
  plugins: [],
}
