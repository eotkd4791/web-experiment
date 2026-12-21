# Observer Pattern

한 곳의 상태가 바뀌면, 구독한 여러 곳에 알림을 보내는 구조.
핵심은 Subject가 구독자 내부를 몰라도 된다.

1. Subject: 구독자를 관리하고 알림 발행.
2. Observer: 알림을 받는 함수/객체
3. unsubscribe: 더는 일림을 받지 않겠다는 해지 함수

> [!question] 공부하면서 궁금한 점.
> PubSub은 뭘까?
> unsubcribe함수를 반환하는 방식은 어떤 의미가 있을까? 어차피 메소드로 있는데?
> `구독 해지에 필요한 observer 함수를 밖에서 따로 저장할 필요가 없다.`
