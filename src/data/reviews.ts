import { Review } from '../types';

export const reviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userId: '1',
    userName: 'Sarah Johnson',
    rating: 5,
    title: 'Amazing sound quality!',
    comment: 'These headphones exceeded my expectations. The noise cancellation is incredible and the battery life is exactly as advertised.',
    date: '2024-01-15',
    verified: true
  },
  {
    id: '2',
    productId: '1',
    userId: '2',
    userName: 'Mike Chen',
    rating: 4,
    title: 'Great value for money',
    comment: 'Solid headphones with good build quality. The only minor issue is they can get a bit warm during long listening sessions.',
    date: '2024-01-10',
    verified: true
  },
  {
    id: '3',
    productId: '2',
    userId: '3',
    userName: 'Emma Davis',
    rating: 5,
    title: 'Perfect fitness companion',
    comment: 'Love tracking my workouts with this watch. GPS is accurate and the heart rate monitor works great during runs.',
    date: '2024-01-12',
    verified: true
  },
  {
    id: '4',
    productId: '3',
    userId: '4',
    userName: 'Jessica Wilson',
    rating: 5,
    title: 'Absolutely gorgeous bag',
    comment: 'The leather quality is exceptional and it goes with everything. Definitely worth the investment.',
    date: '2024-01-08',
    verified: true
  }
];