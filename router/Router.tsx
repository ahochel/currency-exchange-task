import { useMemo } from "react";
import { useExchangeActor } from "@/hooks/useExchangeActor";
import type { ExchangeState } from "@/machines/exchangeMachine";
import CurrencyExchangePage from "@/pages/routes/currencyExchangePage";
import CurrencyRatesPage from "@/pages/routes/currencyRatesPage";
import ExchangeSummaryPage from "@/pages/routes/exchangeSummaryPage";
import TransactionLoading from "@/pages/routes/paymentPage/transactionLoading";
import TransactionSuccess from "@/pages/routes/paymentPage/transactionSuccess";
import WelcomePage from "@/pages/routes/welcomePage";

type RouteRule = {
  matches: (state: ExchangeState) => boolean;
  component: React.FC;
};

const routeRules: RouteRule[] = [
  {
    matches: (state) => state.matches("welcomePage"),
    component: WelcomePage,
  },
  {
    matches: (state) => state.matches("currencyRatesPage"),
    component: CurrencyRatesPage,
  },
  {
    matches: (state) => state.matches("currencyExchangePage"),
    component: CurrencyExchangePage,
  },
  {
    matches: (state) => state.matches("exchangeSummaryPage"),
    component: ExchangeSummaryPage,
  },
  {
    matches: (state) =>
      state.matches({ paymentPage: { transaction: "loading" } }),
    component: TransactionLoading,
  },
  {
    matches: (state) =>
      state.matches({ paymentPage: { transaction: "success" } }),
    component: TransactionSuccess,
  },
];

export const useRouter = () => {
  const [state] = useExchangeActor();

  const Component = useMemo(() => {
    const route = routeRules.find((rule) => rule.matches(state));
    return route?.component || null;
  }, [state]);

  return Component;
};

export default function Router() {
  const Component = useRouter();

  if (!Component) {
    return <div>Route not found</div>;
  }

  return <Component />;
}
