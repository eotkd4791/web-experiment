import type { Observer } from '@/observer/shared/types';

export class Store<T> {
  private observers = new Set<Observer<T>>();

  constructor(private value: T) {}

  getState() {
    return this.value;
  }

  setState(nextValue: T) {
    this.value = nextValue;
    this.notify();
  }

  subscribe(observer: Observer<T>) {
    this.observers.add(observer);

    return () => {
      this.observers.delete(observer);
    };
  }

  private notify() {
    for (const observer of this.observers) {
      observer(this.value);
    }
  }
}
