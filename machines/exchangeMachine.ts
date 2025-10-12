import { assign, createMachine, fromPromise, type StateFrom } from "xstate";

export interface Currency {
  currency: string;
  buy: number;
  sell: number;
}

export interface Transaction {
  id: string;
  amount: number;
  from: string;
  to: string;
}

export interface ExchangeContext {
  acceptedTerms: boolean;
  currencies: Currency[];
  selectedPair: Currency | null;
  amount: number | null;
  transaction: Transaction | null;
  error?: string;
}

export type ExchangeEvent =
  | { type: "SET_ACCEPTED_TERMS"; value: boolean }
  | { type: "NEXT" }
  | { type: "SELECT_PAIR"; pair: Currency }
  | { type: "SET_AMOUNT"; amount: number }
  | { type: "CONFIRM_AMOUNT" }
  | { type: "CONFIRM_EXCHANGE" }
  | { type: "PAYMENT_SUCCESS" };

export const exchangeMachine = createMachine(
  {
    types: {} as {
      context: ExchangeContext;
      events: ExchangeEvent;
    },

    id: "exchange",
    initial: "welcomePage",

    context: {
      acceptedTerms: false,
      currencies: [],
      selectedPair: null,
      amount: null,
      transaction: null,
      error: undefined,
    },

    states: {
      welcomePage: {
        on: {
          SET_ACCEPTED_TERMS: {
            actions: assign({
              acceptedTerms: ({ event }) =>
                (
                  event as Extract<
                    ExchangeEvent,
                    { type: "SET_ACCEPTED_TERMS" }
                  >
                ).value,
            }),
          },
          NEXT: [
            {
              guard: ({ context }) => context.acceptedTerms === true,
              target: "currencyRatesPage.loading",
              actions: "navigateToRates",
            },
            {
              guard: ({ context }) => !context.acceptedTerms,
              actions: "showTermsNotAcceptedAlert",
            },
          ],
        },
      },

      currencyRatesPage: {
        initial: "loading",
        states: {
          loading: {
            invoke: {
              src: "fetchCurrencies",
              onDone: {
                target: "success",
                actions: "setCurrencies",
              },
              onError: {
                target: "failure",
                actions: ["setError", "showErrorAlert"],
              },
            },
          },
          success: {
            on: {
              SELECT_PAIR: {
                actions: assign({
                  selectedPair: ({ event }) =>
                    (event as Extract<ExchangeEvent, { type: "SELECT_PAIR" }>)
                      .pair,
                }),
              },
              NEXT: {
                guard: ({ context }) => context.selectedPair !== null,
                target: "#exchange.currencyExchangePage",
                actions: "navigateToExchange",
              },
            },
          },
          failure: {
            on: {
              NEXT: "loading",
            },
          },
        },
      },

      currencyExchangePage: {
        on: {
          SET_AMOUNT: {
            actions: assign({
              amount: ({ event }) =>
                (event as Extract<ExchangeEvent, { type: "SET_AMOUNT" }>)
                  .amount,
            }),
          },
          CONFIRM_AMOUNT: {
            target: "exchangeSummaryPage",
            actions: "navigateToSummary",
          },
        },
      },

      exchangeSummaryPage: {
        on: {
          CONFIRM_EXCHANGE: {
            target: "paymentPage.transaction.loading",
            actions: "navigateToPayment",
          },
        },
      },

      paymentPage: {
        type: "parallel",
        states: {
          transaction: {
            initial: "idle",
            states: {
              idle: {},
              loading: {
                invoke: {
                  src: "makeTransaction",
                  input: ({ context }) => context,
                  onDone: {
                    target: "success",
                    actions: "setTransaction",
                  },
                  onError: {
                    target: "failure",
                    actions: ["setError", "showErrorAlert"],
                  },
                },
              },
              success: {
                on: { NEXT: "#exchange.paymentPage.payment.loading" },
              },
              failure: { on: { CONFIRM_EXCHANGE: "loading" } },
            },
          },

          payment: {
            initial: "idle",
            states: {
              idle: {},
              loading: {
                invoke: {
                  src: "makePayment",
                  input: ({ context }) => context,
                  onDone: {
                    target: "success",
                    actions: "navigateToPostPayment",
                  },
                  onError: {
                    target: "failure",
                    actions: ["setError", "showErrorAlert"],
                  },
                },
              },
              success: {},
              failure: { on: { NEXT: "loading" } },
            },
          },
        },
      },

      postPaymentPage: { type: "final" },
    },
  },
  {
    actions: {
      setCurrencies: assign({
        currencies: ({ event }: any) => event.output,
      }),
      setTransaction: assign({
        transaction: ({ event }: any) => event.output,
      }),
      setError: assign({
        error: ({ event }: any) => event.error?.message ?? "Unexpected error",
      }),
      showErrorAlert: ({ event }: any) => alert(event.error?.message ?? "Błąd"),
      showTermsNotAcceptedAlert: () =>
        alert("Musisz zaakceptować regulamin, aby przejść dalej."),
      navigateToRates: () => window.history.pushState({}, "", "/rates"),
      navigateToExchange: () => window.history.pushState({}, "", "/exchange"),
      navigateToSummary: () => window.history.pushState({}, "", "/summary"),
      navigateToPayment: () => window.history.pushState({}, "", "/payment"),
      navigateToPostPayment: () => window.history.pushState({}, "", "/done"),
    },

    actors: {
      fetchCurrencies: fromPromise(
        () =>
          new Promise((resolve) =>
            window.setTimeout(() => {
              resolve([
                {
                  currency: "USD/PLN",
                  buy: 1.0,
                  sell: 1.0,
                },
              ]);
              // const res = await fetch("/currencies");
              // if (!res.ok) throw new Error("Failed to fetch currencies");
              // return res.json();
            }, 2000),
          ),
      ),

      makeTransaction: fromPromise(
        async ({ input }: { input: ExchangeContext }) =>
          new Promise((resolve) =>
            window.setTimeout(() => {
              resolve([]);
              // const res = await fetch("/transaction", {
              //   method: "POST",
              //   headers: { "Content-Type": "application/json" },
              //   body: JSON.stringify({
              //     from: input.selectedPair?.from,
              //     to: input.selectedPair?.to,
              //     amount: input.amount,
              //   }),
              // });
              // if (!res.ok) throw new Error("Transaction failed");
              // return res.json();
            }, 2000),
          ),
      ),

      makePayment: fromPromise(
        async ({ input }: { input: ExchangeContext }) =>
          new Promise((resolve) =>
            window.setTimeout(() => {
              resolve([]);
              // const res = await fetch("/pay", {
              //   method: "POST",
              //   headers: { "Content-Type": "application/json" },
              //   body: JSON.stringify({
              //     transactionId: input.transaction?.id,
              //   }),
              // });
              // if (!res.ok) throw new Error("Payment failed");
              // return res.json();
            }, 2000),
          ),
      ),
    },
  },
);

export type ExchangeState = StateFrom<typeof exchangeMachine>;
