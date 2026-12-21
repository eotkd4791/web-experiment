/**
 * @summary 날씨 방송국(Subject)
 * @description
 * 장바구니 수량 변경
 * -> 총 가격 갱신
 * -> "무료 배송까지 5,000원 남음." 배너 갱신
 * -> 분석 로그 전송
 *
 *
 * @example
 * function changeCartCount(nextCount: number) {
 *   updateCartBadge(nextCount);
 *   updateTotalPrice(nextCount);
 *   updateFreeshippingBanner(nextCount);
 *   sendAnalytics(nextCount);
 * }
 * 장바구니 코드가 모든 화면, 배너, 분석 코드의 존재를 알아야 한다.
 * 새 기능 하나 붙일 때마다 장바구니 함수 수정 필요 => 결합도 높음.
 */

import type { Observer } from '@/observer/shared/types';

export class Subject<T> {
  private observers = new Set<Observer<T>>();

  subscribe(observer: Observer<T>) {
    this.observers.add(observer);
    return () => {
      this.observers.delete(observer);
    };
  }

  notify(value: T) {
    for (const observer of this.observers) {
      observer(value);
    }
  }
}
