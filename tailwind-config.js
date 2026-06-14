tailwind.config = {
    theme: {
        extend: {
            colors: {
                blush: {
                    50: '#FFF0F5',   /* Lavender Blush */
                    100: '#FADADD',  /* Pale pink */
                    200: '#FFC0CB',
                    300: '#FFB6C1',
                    400: '#E57399',  /* Primary aesthetic pink */
                    500: '#C24D74',  /* Primary dark */
                    600: '#8A5263',
                    700: '#5C2C3A',  /* Deep warm text */
                }
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Outfit', 'sans-serif'],
            },
            backgroundImage: {
                'romantic-mesh': 'radial-gradient(circle at 10% 20%, rgba(255, 182, 193, 0.6) 0%, transparent 50%), radial-gradient(circle at 90% 80%, rgba(255, 192, 203, 0.5) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(250, 218, 221, 0.7) 0%, transparent 70%)',
            }
        }
    }
}
