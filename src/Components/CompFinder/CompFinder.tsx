import React, { useEffect, useState } from "react";
import { CompanyCompData } from "../../company";
import { getCompData } from "../../api";
import Spinner from "../Spinner/Spinner";
import CompFinderItem from "./CompFinderItem/CompFinderItem";
type Props = {
  ticker: string;
};

const CompFinder = ({ ticker }: Props) => {
  const [companyData, setCompanyData] = useState<CompanyCompData>();
  useEffect(() => {
    const getComps = async () => {
      const value = await getCompData(ticker);
      setCompanyData(value?.data ? value.data[0] : undefined);
    };
    getComps();
  }, [ticker]);
  return (
    <div className="inline-flex rounded-md shadow-sm m-4" role="group">
      {companyData && Array.isArray(companyData.peersList) && companyData.peersList.length > 0 ? (
        companyData.peersList.map((ticker) => (
          <CompFinderItem key={ticker} ticker={ticker} />
        ))
      ) : companyData && (!companyData.peersList || companyData.peersList.length === 0) ? (
        <div>No peers found.</div>
      ) : (
        <Spinner />
      )}
    </div>
  );
};

export default CompFinder;