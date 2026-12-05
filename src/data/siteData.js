import { images } from './images'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reservation', href: '#reservation' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
]

export const heroFeatures = [
  { icon: 'leaf', label: 'Fresh Ingredients' },
  { icon: 'chef', label: 'Expert Chefs' },
  { icon: 'heart', label: 'Made with Love' },
]

export const aboutFeatures = [
  { icon: 'star', label: 'Quality Ingredients', desc: 'Only the freshest produce' },
  { icon: 'chef-hat', label: 'Skilled Chefs', desc: 'Masters of culinary arts' },
  { icon: 'home', label: 'Cozy Ambience', desc: 'Warm and inviting space' },
]

export const menuItems = [
  {
    id: 1,
    name: 'Creamy Alfredo Pasta',
    desc: 'Rich and creamy white sauce with mushrooms and herbs.',
    price: '$14.99',
    image: images.pasta,
    category: "Chef's Special",
  },
  {
    id: 2,
    name: 'Grilled Ribeye Steak',
    desc: 'Juicy grilled steak served with seasonal vegetables.',
    price: '$24.99',
    image: images.steak,
    category: "Chef's Special",
  },
  {
    id: 3,
    name: 'Quinoa & Avocado Salad',
    desc: 'Healthy quinoa, avocado, cherry tomatoes and greens.',
    price: '$12.99',
    image: images.salad,
    category: "Chef's Special",
  },
  {
    id: 4,
    name: 'Chocolate Lava Cake',
    desc: 'Warm chocolate cake with a gooey center.',
    price: '$8.99',
    image: images.lavaCake,
    category: "Chef's Special",
  },
  // South Indian dishes
  {
    id: 5,
    name: 'Masala Dosa',
    desc: 'Crispy rice crepe stuffed with spiced potato filling, served with coconut chutney and sambar.',
    price: '$9.99',
    image: images.dosa,
    category: 'South Indian',
  },
  {
    id: 6,
    name: 'Soft Idli Platter',
    desc: 'Steamed rice cakes served hot with tomato chutney, coconut chutney and sambar.',
    price: '$7.99',
    image: images.idli,
    category: 'South Indian',
  },
  {
    id: 7,
    name: 'Vegetable Sambar',
    desc: 'Tangy lentil and vegetable stew slow-cooked with aromatic South Indian spices.',
    price: '$6.99',
    image: images.sambar,
    category: 'South Indian',
  },
  {
    id: 8,
    name: 'Hyderabadi Biryani',
    desc: 'Fragrant basmati rice layered with spiced meat, saffron and fried onions.',
    price: '$18.99',
    image: images.biryani,
    category: 'South Indian',
  },
  {
    id: 9,
    name: 'Cheese Uttapam',
    desc: 'Thick rice pancake topped with onions, tomatoes, chillies and melted cheese.',
    price: '$10.99',
    image: images.uttapam,
    category: 'South Indian',
  },
  {
    id: 10,
    name: 'Pepper Rasam',
    desc: 'Light and spicy tomato-pepper broth, a classic South Indian comfort soup.',
    price: '$5.99',
    image: images.rasam,
    category: 'South Indian',
  },
  {
    id: 11,
    name: 'Coconut Rice',
    desc: 'Steamed rice tossed with fresh coconut, mustard seeds, curry leaves and cashews.',
    price: '$8.99',
    image: images.coconutRice,
    category: 'South Indian',
  },
  {
    id: 12,
    name: 'Medu Vadai',
    desc: 'Crispy deep-fried lentil doughnuts seasoned with pepper and curry leaves.',
    price: '$7.99',
    image: images.vadai,
    category: 'South Indian',
  },
  {
    id: 13,
    name: 'Ven Pongal',
    desc: 'Comforting rice and lentil porridge tempered with ghee, pepper and cumin.',
    price: '$8.49',
    image: images.pongal,
    category: 'South Indian',
  },
  {
    id: 14,
    name: 'Semiya Payasam',
    desc: 'Creamy vermicelli pudding cooked in milk with cardamom, cashews and raisins.',
    price: '$6.49',
    image: images.payasam,
    category: 'South Indian',
  },
]

export const services = [
  {
    icon: 'truck',
    title: 'Free Delivery',
    desc: 'On orders over $30',
  },
  {
    icon: 'credit-card',
    title: 'Easy Payment',
    desc: '100% secure payment',
  },
  {
    icon: 'tag',
    title: 'Best Offers',
    desc: 'Get best deals',
  },
  {
    icon: 'headphones',
    title: 'Support 24/7',
    desc: 'We are always here',
  },
]

export const footerQuickLinks = [
  'About Us', 'Menu', 'Reservation', 'Gallery', 'Blog', 'Contact Us',
]

export const footerMenuLinks = [
  'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Drinks', "Chef's Special",
]

export const contactInfo = {
  address: '123 Food Street, Flavor Town, FT 56789',
  phone: '+1 234 567 8900',
  email: 'info@inquib.com',
}
