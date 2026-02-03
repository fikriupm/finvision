import React, { useEffect, useState } from "react";
import { CompanyEightK } from "../../company";
import { getEightK } from "../../api";
import Spinner from "../Spinner/Spinner";
import EightKFinderItem from "./EightFinderItem/EightFinderItem";

type Props = {
  ticker: string;
};

const EightKFinder = ({ ticker }: Props) => {
  const [companyData, setCompanyData] = useState<CompanyEightK[]>();
  useEffect(() => {
    const getEightKData = async () => {
      const value = await getEightK(ticker);
      setCompanyData(value?.data);
    };
    getEightKData();
  }, [ticker]);
  return (
    <div className="inline-flex rounded-md shadow-sm m-4" role="group">
      {companyData ? (
        companyData?.slice(0, 5).map((eightK) => {
          return <EightKFinderItem eightK={eightK} />;
        })
      ) : (
        <Spinner />
      )}
    </div>
  );
};

export default EightKFinder;