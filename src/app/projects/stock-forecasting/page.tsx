import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GithubIcon as Github } from "@/components/Icons";

export default function StockForecastingCaseStudy() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link href="/" className="inline-flex items-center gap-2 text-accent hover:underline">
        <ArrowLeft className="h-4 w-4" /> Back to portfolio
      </Link>

      <h1 className="mt-8 text-4xl font-extrabold">Apple stock forecasting</h1>
      <p className="mt-4 text-lg text-muted">
        A team project: a pipeline that takes historical AAPL prices, builds features and compares models that forecast 7 to 90 days ahead.
      </p>
      <a href="https://github.com/omkargutal/Apple-Stock-Forecasting-System" target="_blank" className="mt-6 inline-flex items-center gap-2 font-bold text-accent hover:underline">
        <Github className="h-4 w-4" /> View code
      </a>

      <h2 className="mt-12 text-2xl font-bold">Data</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>Daily OHLCV prices from yfinance.</li>
        <li>Technical indicators such as RSI, MACD and Bollinger Bands, built with pandas.</li>
        <li>Missing values handled and features scaled with scikit-learn&apos;s MinMaxScaler.</li>
      </ul>

      <h2 className="mt-12 text-2xl font-bold">Results</h2>
      <p className="mt-3">
        The test period is June 2018 to December 2019. The baseline predicts that each day closes at the previous day&apos;s price. RMSE is in dollars, and lower is better.
      </p>
      <table className="mt-4 w-full text-left">
        <thead>
          <tr className="border-b border-line">
            {["Model", "RMSE", "How it was tested"].map(h => <th key={h} className="py-2">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {[
            ["Previous close (baseline)", "3.56", "One day ahead"],
            ["GRU", "7.96", "One day ahead"],
            ["LSTM", "9.68", "One day ahead"],
            ["XGBoost", "30.55", "One day ahead, using same-day prices"],
            ["SARIMA", "33.78", "Whole test period at once"],
            ["ARIMA", "36.20", "Whole test period at once"],
          ].map(([model, rmse, method]) => (
            <tr key={model} className="border-b border-line">
              <th className="py-2 pr-4">{model}</th>
              <td className="pr-4">{rmse}</td>
              <td>{method}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className="mt-12 text-2xl font-bold">What the results mean</h2>
      <p className="mt-3">
        None of the models beat the baseline, so this pipeline should not be used to trade. The comparison also mixes test methods: ARIMA and SARIMA had to forecast the whole period at once, while the others saw recent data.
      </p>
      <h2 className="mt-12 text-2xl font-bold">Next steps</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>Predict daily returns instead of price levels.</li>
        <li>Test every model the same way with walk-forward validation.</li>
        <li>Remove same-day values from the XGBoost features.</li>
      </ul>
    </main>
  );
}
