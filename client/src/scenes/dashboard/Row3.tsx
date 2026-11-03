import BoxHeader from '@/components/BoxHeader';
import DashboardBox from '@/components/DashboardBox'
import FlexBetween from '@/components/FlexBetween';
import { useGetKpisQuery, useGetProductsQuery, useGetTransactionsQuery } from '@/state/api'
import { Box, Typography, useTheme } from '@mui/material';
import { DataGrid, type GridCellParams } from '@mui/x-data-grid';
import  { useMemo } from 'react'
import { Cell, Pie, PieChart } from 'recharts';

  const Row3 = () => {
  const { palette } = useTheme();
  const pieColors = [palette.primary[800], palette.primary[500]];
  const { data: kpiData } = useGetKpisQuery();
  const { data: productData } = useGetProductsQuery();
  const { data: transactionData } = useGetTransactionsQuery();
  console.log("transactionData:", transactionData);

  const pieChartData = useMemo(() => {
  if (!kpiData) return [];

  console.log(
    "expensesByCategory:",
    kpiData[0].expensesByCategory
  );

  console.log(
    "keys:",
    Object.keys(kpiData[0].expensesByCategory)
  );

  const totalexpenses = kpiData[0].totalexpenses;

  return Object.entries(kpiData[0].expensesByCategory)
    .filter(([key]) =>
      ["salaries", "supplies", "services"].includes(key)
    )
    .map(([key, value]) => [
      {
        name: key,
        value: Number(value),
      },
      {
        name: `  ${key} of Total`,
        value: totalexpenses - Number(value),
      },
    ]);
}, [kpiData]);
  const productColumns = [
    {
      field: "_id",
      headerName: "Azonosító szám",
      flex: 1,
    },
    {
      field: "expense",
      headerName: "Költség összeg",
      flex: 0.5,
      renderCell: (params: GridCellParams) => ` €  ${params.value}`,
    },
    {
      field: "price",
      headerName: "Termék ára",
      flex: 0.5,
      renderCell: (params: GridCellParams) => ` €  ${params.value}`,
    },
  ];
  
  const transactionColumns = [
    {
      field: "_id",
      headerName: "Azonosító szám",
      flex: 1,
    },
    {
      field: "buyer",
      headerName: "Vásárló",
      flex: 0.67,
    },
    {
      field: "amount",
      headerName: "Összköltség",
      flex: 0.35,
      renderCell: (params: GridCellParams) => ` €  ${params.value}`,
    },
    {
      field: "productIds",
      headerName: "db",
      flex: 0.1,
      renderCell: (params: GridCellParams) => (params.value as Array<string>).length,
    },
  ];
  
  return (
        <>
        <DashboardBox  gridArea="g">
          <BoxHeader 
          title='Termék tipusok lista'
          sideText={`  ${productData?.length} termék`}
          />
          <Box
          mt="0.5rem"
          p="0 0.5rem"
          height="75%"
          sx={{
            "& .MuiDataGrid-root": {
              color: palette.grey[300],
              border: "none"
            },
            "& .MuiDataGrid-cell": {
              borderBottom: `1px solid   ${palette.grey[800]} !important`
            },
            "& .MuiDataGrid-columnHeaders": {
              borderBottom: `1px solid   ${palette.grey[800]} !important`
            },
            "& .MuiDataGrid-columnSeparator": {
              visibility: "hidden",
            },
          }}
          >
          <DataGrid
          columnHeaderHeight={15}
          rowHeight={35} 
          hideFooter={true}
          rows={productData || []}
          columns={productColumns}
          />
          </Box>
        </DashboardBox>
        <DashboardBox  gridArea="h">
          <BoxHeader 
          title='Aktuális rendelések lista'
          sideText={`  ${transactionData?.length} legutóbbi rendelés`}
          />
          <Box
          mt="1rem"
          p="0 0.5rem"
          height="80%"
          sx={{
            "& .MuiDataGrid-root": {
              color: palette.grey[300],
              border: "none"
            },
            "& .MuiDataGrid-cell": {
              borderBottom: `1px solid   ${palette.grey[800]} !important`
            },
            "& .MuiDataGrid-columnHeaders": {
              borderBottom: `1px solid   ${palette.grey[800]} !important`
            },
            "& .MuiDataGrid-columnSeparator": {
              visibility: "hidden",
            },
          }}
          >
          <DataGrid
          columnHeaderHeight={15}
          rowHeight={35} 
          hideFooter={true}
          rows={transactionData || []}
          columns={transactionColumns}
          />
          </Box>
        </DashboardBox>
        <DashboardBox  gridArea="i">
          <BoxHeader title='Kategóriák szerinti kiadások a teljes költségvetés alapján ' sideText="" />
          <FlexBetween mt='0.5rem' gap='0.5rem' p='0 1rem' textAlign='center'>
            {pieChartData?.map((data, i) => (
            <Box key={`  ${data[0].name}-  ${i}`}>
              <PieChart 
                           width={110} 
                           height={80}
                           >
                          <Pie
                          stroke='none'
                          data={data}
                          innerRadius={18}
                          outerRadius={35}
                          paddingAngle={2}
                          dataKey="value"
                          >
                            {data.map((_,index) => (
                              <Cell
                              key={`cell-  ${index}`}
                              fill={pieColors[index]}
                              />
                            ))}
                          </Pie>
                        </PieChart>
                        <Typography variant="h5">
                          {{
                          salaries: "Fizetések",
                          supplies: "Kellékekek",
                          services: "Szolgáltatások",
                         }[data[0].name] || data[0].name}
                         </Typography>
                        <Typography
                        variant="h5"
                        color={palette.grey[300]}
                        >
                        € {data[0].value.toLocaleString()}
                          </Typography> 
            </Box>
            ))}
          </FlexBetween>
        </DashboardBox>
        <DashboardBox  gridArea="j">
          <BoxHeader title='Minőségügyi mutató összehasonlítása' sideText='+15%'/>
          <Box height='15px'
              margin='1.25rem 1rem 0.4rem 1rem'
              bgcolor={palette.primary[800]}
              borderRadius='1rem'>
            <Box  height='15px'
                   bgcolor={palette.primary[600]}
                   borderRadius='1rem'
                   width='75%'
                   ></Box>
          </Box>
          <Typography margin='0 1rem' variant='h6'>
            Teljes összehasonlítás a megfelelő és a selejtes termékek arányait tekintve.
          </Typography>
        </DashboardBox>
        </>
  )
}

export default Row3