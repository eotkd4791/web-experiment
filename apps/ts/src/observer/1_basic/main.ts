import { Subject } from './Subject';

const cartCount = new Subject<number>();

const updateBadge = (count: number) => {
  console.log(`[배지] ${count}`);
};

const updatePrice = (count: number) => {
  console.log(`[가격] ${count * 10000}원`);
};

cartCount.subscribe(updateBadge);
const unsubscribeUpdatePrice = cartCount.subscribe(updatePrice);

cartCount.notify(3);

unsubscribeUpdatePrice();

cartCount.notify(4);
