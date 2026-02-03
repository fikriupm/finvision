import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { CompanyCashFlow } from "../../company";
import { getCashFlow } from "../../api";
import Table from "../Table/Table";
import Spinner from "../Spinner/Spinner";
import { formatLargeMonetaryNumber } from "../../Helpers/NumberFormatting";

type Props = {};

const config = [
  {
    label: "Date",
    render: (company: CompanyCashFlow) => company.date,
  },
  {
    label: "Operating Cashflow",
    render: (company: CompanyCashFlow) =>
      formatLargeMonetaryNumber(company.operatingCashFlow),
  },
  {
    label: "Investing Cash Flow",
    render: (company: CompanyCashFlow) =>
      formatLargeMonetaryNumber(company.netCashProvidedByInvestingActivities),
  },
  {
    label: "Financing Cash Flow",
    render: (company: CompanyCashFlow) =>
      formatLargeMonetaryNumber(company.netCashProvidedByFinancingActivities),
  },
  {
    label: "Cash At End of Period",
    render: (company: CompanyCashFlow) => formatLargeMonetaryNumber(company.cashAtEndOfPeriod),
  },
  {
    label: "CapEX",
    render: (company: CompanyCashFlow) => formatLargeMonetaryNumber(company.capitalExpenditure),
  },
  {
    label: "Net Stock Issuance",
    render: (company: CompanyCashFlow) =>
      formatLargeMonetaryNumber(company.netCommonStockIssuance),
  },
  {
    label: "Free Cash Flow",
    render: (company: CompanyCashFlow) => formatLargeMonetaryNumber(company.freeCashFlow),
  },
];

const CashflowStatement = (props: Props) => {
  const ticker = useOutletContext<string>();
  const [cashFlowData, setCashFlowData] = useState<CompanyCashFlow[]>();
  const [isSubscriptionRequired, setIsSubscriptionRequired] = useState(false);
  const [rateLimitExceeded, setRateLimitExceeded] = useState(false);
  useEffect(() => {
    const getRatios = async () => {
      const result = await getCashFlow(ticker);
      if (result && result.rateLimitExceeded) {
        setRateLimitExceeded(true);
        setIsSubscriptionRequired(false);
        setCashFlowData(undefined);
      } else if (result && result.subscriptionRequired) {
        setIsSubscriptionRequired(true);
        setRateLimitExceeded(false);
        setCashFlowData(undefined);
      } else if (result && result.data && Array.isArray(result.data) && result.data.length > 0) {
        setIsSubscriptionRequired(false);
        setRateLimitExceeded(false);
        setCashFlowData(result.data);
      } else {
        setIsSubscriptionRequired(false);
        setRateLimitExceeded(false);
        setCashFlowData(undefined);
      }
    };
    getRatios();
  }, [ticker]);
  return (
    <>
      {rateLimitExceeded ? (
        <div className="subscription-required-message">
          <span className="icon" role="img" aria-label="alert">⏳</span>
          <div>
            <div style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>API Rate Limit Exceeded</div>
            <div>You have made too many requests. Please wait and try again later.</div>
          </div>
        </div>
      ) : isSubscriptionRequired ? (
        <div className="subscription-required-message">
          <span className="icon" role="img" aria-label="lock">🔒</span>
          <div>
            <div style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Premium Data Required</div>
            <div>This stock requires a paid API subscription to view the cash flow statement.</div>
          </div>
        </div>
      ) : cashFlowData ? (
        <Table config={config} data={cashFlowData}></Table>
      ) : (
        <Spinner />
      )}
    </>
  );
};

export default CashflowStatement;
