import BoxHeader from '@/components/BoxHeader'
import DashboardBox from '@/components/DashboardBox'
import { useGetKpisQuery } from '@/state/api'
import { useTheme } from '@mui/material'
import { useMemo } from 'react'
import { ResponsiveContainer, AreaChart, XAxis, YAxis, Tooltip, Area, CartesianGrid, Line, Legend, LineChart, BarChart, Bar } from 'recharts'

const Row1 = () => {
  const { palette } = useTheme();
  const { data } = useGetKpisQuery();
  const allProdexpenses = useMemo(() => {
    return (
      data &&
      data[0].monthlyData.map(({ month, allProd, expenses }) => {
        return {
          name: month.substring(0, 3),
          allProd: allProd,
          expenses: expenses
        };
      })
    );
  }, [data]);

  const allProdProfit = useMemo(() => {
    return (
      data &&
      data[0].monthlyData.map(({ month, allProd, expenses }) => {
        return {
          name: month.substring(0, 3),
          allProd: allProd,
          profit: (allProd - expenses).toFixed(0),
        };
      })
    );
  }, [data]);
  const allProdExpense = useMemo(() => {
    return (
      data &&
      data[0].monthlyData.map(({ month, allProd, expenses }) => {
        return {
          name: month.substring(0, 3),
          allProd: allProd,
          profit: (allProd - expenses).toFixed(0),
        };
      })
    );
  }, [data]);
  
  return (
        <>
        <DashboardBox  gridArea="a">
          <BoxHeader 
          title='Összes gyártott termék és megfelelő termék éves grafikon'
          />
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
            width={500}
            height={400}
            data={allProdexpenses}
            margin={{
              top: 15,
              right: 25,
              left: -10,
              bottom: 60, 
            }}
            >
              <defs>
                <linearGradient id="colorallProd" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" 
                        stopColor={palette.primary[300]} 
                        stopOpacity={0.5}/>
                        <stop offset="95%" 
                        stopColor={palette.primary[300]} 
                        stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorexpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" 
                        stopColor={palette.primary[300]} 
                        stopOpacity={0.5}/>
                        <stop offset="95%" 
                        stopColor={palette.primary[300]} 
                        stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" 
                     style={{fontSize: "10px"}} />
              <YAxis />
              <XAxis tickLine={false}
                     axisLine={{ strokeWidth: "0" }} 
                     style={{fontSize:"3px"}} />
              <YAxis />
              <Tooltip />
              <Area 
                    type="monotone" 
                    dataKey="allProd"
                    name='Összes gyártott termék'
                    dot={true}
                    stroke={palette.primary.main}
                    fillOpacity={1}
                    fill="url(#colorallProd)"
                    />
                <Area 
                    type="monotone" 
                    dataKey="expenses"
                    name='Megfelelő termék'
                    dot={true} 
                    stroke={palette.primary.main}
                    fillOpacity={1}
                    fill="url(#colorexpenses)"
                    />
            </AreaChart>
          </ResponsiveContainer>
        </DashboardBox>
        <DashboardBox  gridArea="b">
          <BoxHeader 
          title='Összes gyártott termék és selejtes termék éves grafikon'
          />
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
            width={500}
            height={400}
            data={allProdProfit}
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
              <Legend
              height={20}
              wrapperStyle={{
                margin: "0 0 10px 0"
              }}
              />
              <Line
              yAxisId="left"
              type="monotone"
              dataKey="profit"
              name="Selejtes termék"
              stroke={palette.tertiary[500]}
              />
              <Line
              yAxisId="right"
              type="monotone"
              dataKey="allProd"
              name="Összes gyártott termék"
              stroke={palette.primary.main}
              />
              </LineChart>
          </ResponsiveContainer>
        </DashboardBox>
        <DashboardBox  gridArea="c">
          <BoxHeader
            title='Gyártási volumen éves grafikon'
            sideText='+1,25%'
            />
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              width={500}
              height={300}
              data={allProdExpense}
              margin={{
                top: 17,
                right: 15,
                left: -5,
                bottom: 58,
              }}
              >
              <defs>
                <linearGradient id='colorallProd' x="0" y1="0" x2="0" y2="1">
                <stop
                offset="5%"
                stopColor={palette.primary[300]}
                stopOpacity={0.8}
                />
                <stop
                offset="95%"
                stopColor={palette.primary[300]}
                stopOpacity={0}
                />
              </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={palette.grey[800]}/>
              <XAxis dataKey="name" 
                     axisLine={false} 
                     tickLine={false} 
                     style={{ fontSize: "10px" }}/>
              <YAxis axisLine={false} 
                     tickLine={false} 
                     style={{ fontSize: "10px" }}/>
              <Tooltip />
              <Bar 
              dataKey="allProd" 
              name="Összes gyártott termék"
              fill="url(#colorallProd)" />
            </BarChart>
          </ResponsiveContainer>
        </DashboardBox>
        </>
  )
}



export default Row1;