declare module "remote_app/store" {
  export type CounterStore = {
    count: number;
    increment: () => void;
  };

  export const useCounterStore: <T>(selector: (s: CounterStore) => T) => T;
}

declare module "remote_app/Button" {
  import type { ComponentType } from "react";
  const RemoteButton: ComponentType;
  export default RemoteButton;
}
