import BoxHeader from '@/components/BoxHeader'
import DashboardBox from '@/components/DashboardBox'
import { useGetProductsQuery, useGetKpisQuery } from '@/state/api'
import { Typography, useTheme, Box,  } from '@mui/material'
import  { useMemo } from 'react'
import FlexBetween from '@/components/FlexBetween'
import {  CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from 'recharts'

const pieData = [
  {name: "Group A", value: 600 },
  { name: "Group B", value: 400 },
]
const Row2 = () => {
  const { palette } = useTheme();
  const pieColors = [palette.primary[800], palette.primary[300]];
  const { data: operationalData } = useGetKpisQuery();
  const { data: productData } = useGetProductsQuery();
  console.log("productData:", productData);
  const operationalexpenses = useMemo(() => {
    return (
      operationalData &&
      operationalData[0].monthlyData.map(({ month, operationalexpenses, nonOperationalexpenses  }) => {
        return {
          name: month.substring(0, 3),
          "Operational expenses": operationalexpenses,
          "Non Operational expenses": nonOperationalexpenses
        };
      })
    );
  }, [operationalData]);
  const productExpenseData = useMemo(() => {
    return (
      productData &&
      productData.map(({ _id, price, expense }) => {
        return {
          id: _id,
          price: price,
          expense: expense, 
        };
      })
    );
  }, [productData]);
  return (
        <>
        <DashboardBox  gridArea="d">
          <BoxHeader
          title='Tervezett és nem tervezett kiadások éves grafikon'
          sideText=''
          />
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
            data={operationalexpenses}
            margin={{
              top: 20,
              right: 0,
              left: -10,
              bottom: 55, 
            }}
            >
              <CartesianGrid vertical={false} stroke={palette.grey[800]}/>
                <XAxis
                dataKey="name"
                tickLine={false}
                style={{fontSize: '10px'}}
                />
              <YAxis
              yAxisId="left"
              orientation='left'
              tickLine={false}
              axisLine={false}
              style={{ fontSize: "10px" }}
              />
              <YAxis
              yAxisId="right"
              orientation="right"
              tickLine={false}
              axisLine={false}
              style={{ fontSize: "10px" }}
              />
              <Tooltip/>
              <Line
              yAxisId="left"
              type="monotone"
              dataKey="Non Operational expenses"
              name='Nem tervezett költség'
              stroke={palette.tertiary[500]}
              />
              <Line
              yAxisId="right"
              type="monotone"
              dataKey="Operational expenses"
              name='Tervezett költség'
              stroke={palette.primary.main}
              />
              </LineChart>
          </ResponsiveContainer>
        </DashboardBox>
        <DashboardBox  gridArea="e">
          <BoxHeader title='Termékgyártási KPI központ' sideText=''/>
          <FlexBetween mt="0.25rem" gap="1.5rem" pr="1rem">
          <PieChart 
             width={110} 
             height={100}
             margin={{
              top: 0,
              right: -10,
              left: 10,
              bottom: 0,
             }}
             >
            <Pie
            stroke='none'
            data={pieData}
            innerRadius={18}
            outerRadius={38}
            paddingAngle={2}
            dataKey="value"
            >
              {pieData.map((_,index) => (
                <Cell
                key={`cell-  ${index}`}
                fill={pieColors[index]}
                />
              ))}
            </Pie>
          </PieChart>
          <Box ml="-0.7rem" flexBasis="40%" textAlign="center">
            <Typography variant='h5'>Cél termék megfelelőség:</Typography>
            <Typography m="0.3rem 0" variant='h3' color={palette.primary[300]}>
              89%
            </Typography>
            <Typography variant='h6'>A gyár által kitűzött megfelelőségi érték.</Typography>
          </Box>
          <Box flexBasis="40%">
            <Typography variant='h5'>Összes gyártott termék és selejt arány:</Typography>
            <Typography variant='h6'>
              15%-os selejt arány
            </Typography>
            <Typography mt="0.4rem" variant='h5'>
              Profit szint:
            </Typography>
            <Typography variant='h6'>
              30%-ra emelkedett a múlt hónapban.
            </Typography>
          </Box>
          </FlexBetween>
        </DashboardBox>
        <DashboardBox  gridArea="f">
        <BoxHeader title='Gyártott termék ára és annak költsége grafikon' sideText='' />
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart
          margin={{
            top: 20,
            right: 25,
            bottom: 40,
            left: -10,
          }}
          >
            <CartesianGrid stroke={palette.grey[800]}/>
            <XAxis 
                  type='number' 
                  dataKey='price' 
                  name='Termék ára' 
                  axisLine={false}
                  tickLine={false}
                  style={{ fontSize: "10px" }}
                  tickFormatter={(v) => `€ ${v}`}
                  />
            <YAxis 
                  type='number' 
                  dataKey='expense' 
                  name='Termék költsége' 
                  axisLine={false}
                  tickLine={false}
                  style={{ fontSize: "10px" }}
                  tickFormatter={(v) => ` € ${v}`}
                  />
            <ZAxis type='number' range={[20,10]} />
            <Tooltip formatter={(v) => ` €  ${v}`} />
            <Scatter 
                 name='Product Expense Ratio' 
                 data={productExpenseData} 
                 fill={palette.tertiary[500]} 
                 />
          </ScatterChart>
        </ResponsiveContainer>
        </DashboardBox>
        </>
  )
}
export default Row2