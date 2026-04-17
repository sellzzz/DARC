import React from 'react';
import Layout from '@theme/Layout';
import {
  Box,
  Card,
  Chip,
  Container,
  CssVarsProvider,
  Divider,
  Grid,
  LinearProgress,
  List,
  ListItem,
  Stack,
  Table,
  Typography,
} from '@mui/joy';
import { customTheme } from '../theme';

const metrics = [
  { name: '在线节点', value: '128', trend: '+5.8%', level: 'success' },
  { name: 'TPS', value: '842', trend: '+2.1%', level: 'primary' },
  { name: '待处理提案', value: '17', trend: '-3', level: 'warning' },
  { name: '高优先级告警', value: '2', trend: '+1', level: 'danger' },
];

const alerts = [
  { time: '10:23:12', service: 'Runtime VM', severity: 'High', detail: '区块执行延迟超过阈值（420ms）' },
  { time: '10:20:03', service: 'Voting Machine', severity: 'Medium', detail: '提案 #302 处理队列持续堆积' },
  { time: '10:14:55', service: 'Plugin System', severity: 'Low', detail: '插件注册耗时轻微抖动' },
];

const healthBars = [
  { label: 'API Gateway', value: 92 },
  { label: 'State Manager', value: 87 },
  { label: 'Instruction Machine', value: 79 },
  { label: 'Dashboard Service', value: 95 },
];

export default function MonitoringPage() {
  return (
    <Layout title="监控大盘原型" description="DARC 监控页面雏形">
      <CssVarsProvider disableTransitionOnChange theme={customTheme}>
        <Box sx={{ background: 'linear-gradient(180deg, #F8FAFF 0%, #FFFFFF 40%)', minHeight: '100vh', py: 6 }}>
          <Container maxWidth="xl">
            <Stack spacing={4}>
              <Box>
                <Typography level="h1">DARC 监控网页雏形</Typography>
                <Typography level="body-md" sx={{ mt: 1 }}>
                  用于快速观察协议运行状态、关键性能指标与实时告警的原型页面。
                </Typography>
              </Box>

              <Grid container spacing={2}>
                {metrics.map((item) => (
                  <Grid key={item.name} xs={12} sm={6} lg={3}>
                    <Card variant="soft" sx={{ p: 2.5 }}>
                      <Typography level="body-sm">{item.name}</Typography>
                      <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mt: 1 }}>
                        <Typography level="h2">{item.value}</Typography>
                        <Chip color={item.level} size="sm" variant="soft">
                          {item.trend}
                        </Chip>
                      </Stack>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              <Grid container spacing={2}>
                <Grid xs={12} md={5}>
                  <Card variant="outlined" sx={{ height: '100%' }}>
                    <Typography level="title-lg">组件健康度</Typography>
                    <Divider sx={{ my: 2 }} />
                    <Stack spacing={2}>
                      {healthBars.map((item) => (
                        <Box key={item.label}>
                          <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                            <Typography level="body-sm">{item.label}</Typography>
                            <Typography level="body-sm">{item.value}%</Typography>
                          </Stack>
                          <LinearProgress determinate value={item.value} />
                        </Box>
                      ))}
                    </Stack>
                  </Card>
                </Grid>

                <Grid xs={12} md={7}>
                  <Card variant="outlined" sx={{ height: '100%' }}>
                    <Typography level="title-lg">实时告警</Typography>
                    <Divider sx={{ my: 2 }} />
                    <Table hoverRow>
                      <thead>
                        <tr>
                          <th>时间</th>
                          <th>模块</th>
                          <th>级别</th>
                          <th>详情</th>
                        </tr>
                      </thead>
                      <tbody>
                        {alerts.map((row) => (
                          <tr key={`${row.time}-${row.service}`}>
                            <td>{row.time}</td>
                            <td>{row.service}</td>
                            <td>{row.severity}</td>
                            <td>{row.detail}</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </Card>
                </Grid>
              </Grid>

              <Card variant="outlined">
                <Typography level="title-lg">值班建议</Typography>
                <List marker="disc" sx={{ mt: 1 }}>
                  <ListItem>优先排查 Runtime VM 的执行延迟，确认是否由短时链上拥堵导致。</ListItem>
                  <ListItem>关注提案队列趋势，必要时临时提升投票机资源配额。</ListItem>
                  <ListItem>将本页接入真实 API 后，可扩展为完整运维大屏。</ListItem>
                </List>
              </Card>
            </Stack>
          </Container>
        </Box>
      </CssVarsProvider>
    </Layout>
  );
}
