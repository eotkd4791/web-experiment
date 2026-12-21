## 1. RADIO

### Requirements

- 사용자의 인터렉션에 대한 피드백을 주기 위한 UI
- 타입 5개, 각 상태는 구별 가능하도록 icon같은 indicator 필요.
  1. success
  2. error
  3. warning
  4. info
  5. loading
- toast가 뜨는 위치 지정(상/하단+좌우)
- 특정 시간이 지나면 없어져야함.(umount)
- 동시에 여러개 발생하면 1개가 아니라는 표시가 있어야함 (stacked)
  - 최근 n개의 toast만 볼 수 있도록 최대 갯수 제한 필요.
  - toast 영역에 mouseenter 이벤트 발생시
    - 겹쳐진 toast들이 펼쳐져서 사용자가 각각 하나씩 볼 수 있어야함.
    - umount 하지 말아야함. (clearTimeout)
    - mouseleave 이벤트 발생시 특정 시간 지난 후에 없어져야함.

### Architecture

- 같은 DOM tree라면 상태 변경으로 인해 불필요한 렌더링 발생할 수 있음 -> portal을 이용하여 다른 DOM tree에 render
- 어느 위치에서도 `toast.success('message');` 형태로 toast를 사용할 수 있어야함. 따라서 scope는 root이어야함.

### Data Model

- type: 'success' | 'error' | 'warning' | 'info' | 'loading'
- n개의 toast 동시 발생 가능
  - 먼저 생성된 toast가 먼저 소멸함: 선입선출 자료구조인 queue로 관리

---

### Interface

```ts
declare interface Toaster {
  success(message: string): void;
  error(message: string): void;
  warning(message: string): void;
  info(message: string): void;
  loading(message: string): void;
}

toast.success('success');
toast.error('error');
toast.warning('warning');
toast.info('info');
toast.loading('loading');
```

```tsx
// main.ts

// position: 'top-left' | 'top-center' | 'top-right' |'bottom-left'|'bottom-center'|'bottom-right'
<ToastProvider position={position}>
  <App />
</ToastProvider>
```

### Observability

- toast 영역에 마우스 커서가 머무는 시간을 관측하여 지속시간을 얼마나 줄지 판단.
