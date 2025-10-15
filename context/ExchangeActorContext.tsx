import { useActorRef } from "@xstate/react";
import { createContext } from "react";
import type { ActorRef } from "xstate";
import {
  type ExchangeEvent,
  type ExchangeState,
  exchangeMachine,
} from "@/machines/exchangeMachine";

export const ExchangeActorContext = createContext<ActorRef<
  ExchangeState,
  ExchangeEvent
> | null>(null);

export const ExchangeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const actor = useActorRef(exchangeMachine);

  return (
    <ExchangeActorContext.Provider value={actor}>
      {children}
    </ExchangeActorContext.Provider>
  );
};
