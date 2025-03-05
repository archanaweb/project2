import ReportTable from "./common/ReportTable";

const columns = [
    { field: 'id', headerName: 'ID', classes: '' },
    { field: 'sid', headerName: 'Sid', classes: '' },
    { field: 'marks', headerName: 'Marks', classes: '' },
    { field: 'result', headerName: 'Result', classes: 'text-[#00F890] font-semibold' },
    { field: 'action', headerName: 'Action', classes: '' }
  ];
  
  const rows = [
    { 
      id: 899, 
      sid: 'bilalSheikh',
      marks: 100, 
      result: <span className={`border text-[14px] font-semibold w-full md:min-w-[72px] md:max-w-fit flex     items-center px-4 capitalize h-[35px] rounded-full border-[#00F890] bg-[#EEFFF8] text-[#00F890]`}
      >
        Passed
      </span>, action: 'export' }
  ]

const UserQuestionnaireReportTable = () => {
  return (
    <ReportTable columns={columns} rows={rows}  />
  )
}

export default UserQuestionnaireReportTable