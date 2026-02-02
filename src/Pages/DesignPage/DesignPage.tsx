import React from 'react'
import Table from '../../Components/Table/Table'
import { testIncomeStatementData } from '../../Components/Table/TestDataCompany'

type Props = {
  config: any;
  data: any;
}

const DesignPage = (props: Props) => {
  return (
    <>
      <h1>Design Page</h1>
      <h2>This page is finvision design. this is we well our design aspect</h2>
      <Table data={testIncomeStatementData} config={props.config} />
    </>
  )
}

export default DesignPage