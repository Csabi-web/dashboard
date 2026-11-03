import DashboardBox from "@/components/DashboardBox";
import FlexBetween from "@/components/FlexBetween";
import { useGetKpisQuery } from "@/state/api";
import { Box, Button, Typography, useTheme } from "@mui/material";
import  { useMemo, useState } from "react";
import { CartesianGrid, Label, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import regression, { type DataPoint } from "regression";

const Predictions = () => {
  const { palette } = useTheme();
  const [isPredictions, setIsPredictions] = useState(false);
  const { data: kpiData } = useGetKpisQuery();
  const formattedData = useMemo(() => {
    if (!kpiData) return [];
    const monthData = kpiData[0].monthlyData;

    const formatted: Array<DataPoint> = monthData.map(
        ({ allProd }, i: number) => {
            return [i, allProd]
        }
    );
    const regressionLine = regression.linear(formatted);
    return monthData.map(({ month, allProd }, i: number) => {
        return {
            name: month,
            "Actual allProd": allProd,
            "Regression Line":regressionLine.points[i][1],
            "Predicted allProd": regressionLine.predict(i + 12)[1]
        }
    })
  }, [kpiData])

  return <DashboardBox
    width="100%"
    height="100%"
    p="1rem"
    overflow="hidden"
    >
        <FlexBetween m="1rem 2.5rem" gap="0.3rem">
          <Box>
            <Typography variant="h3">Összes gyártott termék és a Regressziós vonal</Typography>
            <Typography variant="h6">
                A gyár által előállított összes termék és annak regressziós vonala.
            </Typography>
          </Box>
          <Button 
          onClick={() => setIsPredictions(!isPredictions)}
          sx={{
            color: palette.grey[900],
            backgroundColor: palette.grey[700],
            boxShadow: "0.1rem0.1rem 0.1rem 0.1rem rgba(0,0,0,.4)"
          }}
          >
            Mutasd meg az előrejelzést jövő évre
          </Button>
        </FlexBetween>
        <ResponsiveContainer width="100%" height="100%">
            <LineChart
            data={formattedData}
            margin={{
              top: 20,
              right: 75,
              left: 20,
              bottom: 80, 
            }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={palette.grey[800]}/>
                <XAxis dataKey="name" tickLine={false} style={{ fontSize: '10px' }}>
                <Label value="Hónap" offset={-5} position="insideBottom" />
                </XAxis>
              <YAxis
              domain={[12000, 26000]}
              axisLine={{ strokeWidth: "0" }}
              style={{ fontSize: "10px" }}
              tickFormatter={(v) => `   ${v}`}
              >
                <Label value="Termék" angle={-90} offset={-5} position="insideLeft" />
                </YAxis>
              <Tooltip/>
              <Legend verticalAlign="top"/>
              <Line
              type="monotone"
              dataKey="Actual allProd"
              name="Jelenlegi kibocsátás"
              stroke={palette.primary.main}
              strokeWidth={0}
              dot={{ strokeWidth: 5 }}
              />
              <Line
              type="monotone"
              dataKey="Regression Line"
              name="Regressziós vonal"
              stroke="#8884d8"
              dot={false}
              />
              {isPredictions && (
                <Line
              strokeDasharray="5 5"
              dataKey="Predicted allProd"
              name="Előrelátható gyártási mennyiség"
              stroke={palette.secondary[500]}
              />
              )}
              </LineChart>
          </ResponsiveContainer>
  </DashboardBox>;
};

export default Predictions;
