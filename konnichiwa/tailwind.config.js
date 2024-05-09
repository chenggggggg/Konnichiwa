/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'wood-brown': '#3e2e23',      // A deep brown reminiscent of wood.
        'hinoki-wood': '#f8ddb8',
        'off-white': '#fefefe',       // A soft off-white color.
        'sakura-pink': '#f6aec9',     // A gentle, not-too-bright pink.
        'autumn-terra': '#C76467'
      },
      fontFamily: {
        'body': ['SawarabiMincho-Regular', 'sans-serif'],
        'thin': ['NotoSansJP-Thin', 'sans-serif'],
        'extraLight': ['NotoSansJP-ExtraLight', 'sans-serif'],
        'light': ['NotoSansJP-Light', 'sans-serif'],
        'regular': ['NotoSansJP-Regular','sans-serif'],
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
        'hero-pattern': "url('/images/sumie-bird-on-a-plum.jpg')",
        'sushi-menu': "url('/images/sushi-menu.jpg')",
        'teppanyaki-menu': "url('/images/teppanyaki-menu.jpg')",
        'atmosphere-1': "url('/images/sfeerfoto-1.jpg')",
        'atmosphere-2': "url('/images/sfeerfoto-2.jpg')",
        'atmosphere-3': "url('/images/sfeerfoto-3.jpg')",
        'atmosphere-4': "url('/images/sfeerfoto-4.png')",
      },
      flexGrow: {
        '4': '4',
      },
      transitionProperty: {
        'size': 'font-size'
      }
    },
  },
  plugins: [],
}
