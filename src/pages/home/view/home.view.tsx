import Container from "@/components/layout/container";
import { Text, HStack, Icon, Stat, Card, Stack, DataList} from "@chakra-ui/react"
import { LuDollarSign, LuTrendingDown, LuTrendingUp  } from "react-icons/lu"
import { Chart, useChart } from "@chakra-ui/charts"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
  Pie,
  PieChart,
  Cell,
  Label
} from "recharts"
import { IPropsTransactionDashboard, IPropsResumeYear, IPropsResumeMonth, IPropsHomeChartData, IPropsHomeTransactionBackwardData} from '@/types/index';
import {formatValueNumber} from "@/utils/format-current";

import { InfoTip } from "@/components/ui/toggle-tip";
export default function HomeView({
  homeCardData,
  homeChartData,
  homeGraficTypeData,
  homeTransactionBackwardData
} : IPropsTransactionDashboard ) {

  return (
    <Container>
      <Text fontSize="2xl" fontWeight="bold" mb="4">
        Dashboard
      </Text>
      <HStack>
        <CardTypeReceita
          totalReceita={homeCardData?.resumeYear?.totalReceita}
        />
        <CardTypeDespesa
          totalDespesa={homeCardData?.resumeYear?.totalDespesa}
        />
        <CardPaid
          totalPaid={homeCardData?.resumeMonth?.totalPaid || 0}
          totalRegister={homeCardData?.resumeMonth?.totalRegister || 0}
        />
      </HStack>
      <Stack>
        <Card.Root size="sm" mt={5} > 
          <Card.Header>
            <Card.Title>Gráfico de Receitas e Despesas</Card.Title>
            <Card.Description>Comparação mensal do ano de 2025</Card.Description>
          </Card.Header>
            <Card.Body>
              <ChartDash 
                data={homeChartData || []}
              />
            </Card.Body>
        </Card.Root>
      </Stack>
      <HStack direction={{ base: "column", md: "row" }}  >
         
        <Card.Root w="50%"  h={'xs'}  size="sm" mt={5}>
          <Card.Header>
            <Card.Title>Categoria de Despesas</Card.Title>
            <Card.Description>Comparação do mês atual</Card.Description>
          </Card.Header>
            <Card.Body>
              <ChartPieGroupType
                data={homeGraficTypeData || []} 
              />
            </Card.Body>
        </Card.Root>
        <Card.Root  w="50%" h={'xs'} size="sm" mt={5}>
          <Card.Header>
            <Card.Title>Despesas</Card.Title>
            <Card.Description>atrasadas/vencem hoje do mês atual</Card.Description>
          </Card.Header>
            <Card.Body>
              <TransactionAtrasada
                data={homeTransactionBackwardData || []}
              />
            </Card.Body>
        </Card.Root>
      </HStack>
    </Container>
  );
}

const CardTypeReceita = ({ totalReceita } : IPropsResumeYear ) => {
  return (
    <Stat.Root maxW="240px" borderWidth="1px" p="4" rounded="md">
      <HStack justify="space-between">
        <Stat.Label>Receita</Stat.Label>
        <Icon color="fg.muted">
          <LuTrendingUp />
        </Icon>
      </HStack>
      <HStack>
        <Stat.ValueText color={'green.700'}> { totalReceita ? formatValueNumber(totalReceita) : 'R$ 0,00' } </Stat.ValueText>
      </HStack>
      <Stat.HelpText>acumulado do ano</Stat.HelpText>
    </Stat.Root>
  )
}
 
const CardTypeDespesa = ({ totalDespesa } : IPropsResumeYear ) => {
  return (
    <Stat.Root maxW="240px" borderWidth="1px" p="4" rounded="md">
      <HStack justify="space-between">
        <Stat.Label>Despesa</Stat.Label>
        <Icon color="fg.muted">
          <LuTrendingDown />
        </Icon>
      </HStack>
      <HStack>
        <Stat.ValueText color={'red.500'}>{ totalDespesa ? formatValueNumber(totalDespesa) : 'R$ 0,00' }</Stat.ValueText>
      </HStack>
      <Stat.HelpText>acumulado do ano</Stat.HelpText>
    </Stat.Root>
  )
}

const CardPaid = ({ totalPaid, totalRegister } : IPropsResumeMonth ) => {
  return (
    <Stat.Root maxW="240px" borderWidth="1px" p="4" rounded="md">
      <HStack justify="space-between">
        <Stat.Label>Despesas Pagas</Stat.Label>
        <Icon color="fg.muted">
          <LuDollarSign />
        </Icon>
      </HStack>
      <HStack>
        <Stat.ValueText>{`${totalPaid}/${totalRegister}`}</Stat.ValueText>
      </HStack>
      <Stat.HelpText>do mês atual</Stat.HelpText>
    </Stat.Root>
  )
}

const ChartDash = ({ data } : IPropsHomeChartData ) => {
  
  const chart = useChart({
    data: data || [],
    series: [
      { name: "receita", color: "teal.solid" },
      { name: "despesa", color: "red.500" },
    ],
  })

  return (
    <Chart.Root maxH="xs" chart={chart}>
       
      <BarChart data={chart.data} barSize={30} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid stroke={chart.color("border.muted")} vertical={false} />
        <XAxis
          axisLine={false}
          tickLine={false}
          dataKey={chart.key("month")}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis 
          tickLine={false} 
          axisLine={false}
          stroke={chart.color("border")} 
          tickFormatter={chart.formatNumber({
            style: "currency",
            currency: "BRL",
            notation: "compact",
          })}
        />
        <Tooltip
          cursor={{ fill: chart.color("bg.muted") }}
          animationDuration={100}
          content={<Chart.Tooltip />}
        />
        <Legend content={<Chart.Legend />} />
        {chart.series.map((item) => (
          <Bar
            isAnimationActive={true}
            key={item.name}
            dataKey={chart.key(item.name)}
            fill={chart.color(item.color)}
            stroke={chart.color(item.color)}
            stackId={item.stackId}
            
          >
          </Bar>
        ))}
      </BarChart>
    </Chart.Root>
  )
}


const ChartPieGroupType = ({ data } : any ) => {
   
 
  const chart = useChart({
    data: data || [],
  });

  return (
    <>
      {chart.data.length === 0 && (
        <DataList.Root orientation="horizontal" divideY="1px">
            <DataList.Item>
              <DataList.ItemLabel>Nenhuma transação encontrada</DataList.ItemLabel>
            </DataList.Item>
        </DataList.Root>
      )}
   
    <Chart.Root boxSize="210px" chart={chart} mx="auto">
      <PieChart>
        <Tooltip
          cursor={false}
          animationDuration={100}
          content={<Chart.Tooltip hideLabel />}
        />
        <Pie
          innerRadius={80}
          outerRadius={100}
          isAnimationActive={true}
          data={chart.data}
          dataKey={chart.key("value")}
          nameKey="name"
          labelLine={{ strokeWidth: 2 }}
          label={
            ({ name, index }) => {
            const { value } = chart.data[index ?? -1]
            const percent = value / chart.getTotal("value")
            return `${name}: ${(percent * 100).toFixed(1)}%`
          }
          }
        >
          <Label
            content={({ viewBox }) => (
              <Chart.RadialText
                viewBox={viewBox}
                title={chart.getTotal("value").toLocaleString()}
                description="R$"
              />
            )}
          />
          {chart.data.map((item: any) => (
            <Cell
              key={item.name}
              strokeWidth={2}
              fill={chart.color(item.color)}
            />
          ))}
        </Pie>
      </PieChart>
    </Chart.Root>
     </>
  )
}

const TransactionAtrasada = ({ data } : IPropsHomeTransactionBackwardData) => {
  return (
    <DataList.Root orientation="horizontal" divideY="1px">
      {data.length === 0 && (
        <DataList.Item>
          <DataList.ItemLabel>Nenhuma transação encontrada</DataList.ItemLabel>
        </DataList.Item>
      )}

      {data.map((item, index) => (
        <DataList.Item key={index}>
          <DataList.ItemLabel>
            {item.dateCompetence}
            <InfoTip colorPalette={item.status === "Em atraso" ? "red" : "blue"}>{item.status}</InfoTip>
          </DataList.ItemLabel>
          <DataList.ItemValue>{item.description}</DataList.ItemValue>
        </DataList.Item>
      ))}
    </DataList.Root>
  )
}