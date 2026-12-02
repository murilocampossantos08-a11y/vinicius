export const colors = {
  bg: '#121212',
  surface: '#1C1713',
  card: '#241D17',
  border: '#3A2F25',
  brown: '#4A3426',
  gold: '#C9A24B',
  cream: '#F3E9DA',
  muted: '#9C8F80',
  danger: '#E5645F',
  success: '#6BBF7A',
};

export const radius = { sm: 8, md: 12, lg: 18 };

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const shadow = {
  shadowColor: '#000',
  shadowOpacity: 0.3,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 4 },
  elevation: 4,
};

export const catEmoji = (category) => (category ? String(category).trim().charAt(0).toUpperCase() : 'C');
