import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, FileText, Bell, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/page-header';

const stats = [
  { title: 'Total Users', value: '1,234', icon: Users, change: '+12%' },
  { title: 'Documents', value: '567', icon: FileText, change: '+8%' },
  { title: 'Notifications', value: '23', icon: Bell, change: '-3%' },
  { title: 'Growth', value: '89%', icon: TrendingUp, change: '+15%' },
];

const Dashboard = () => {
  return (
    <>
      <PageHeader
        title='Dashboard'
        description='Welcome back! Here is an overview of your application.'
        breadcrumbs={[{ label: 'Dashboard' }]}
        actions={<Button>Create New</Button>}
      />

      <div className='p-6 space-y-6'>
        {/* Stats Grid */}
        <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
          {stats.map(stat => (
            <Card key={stat.title}>
              <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                <CardTitle className='text-sm font-medium'>{stat.title}</CardTitle>
                <stat.icon className='size-4 text-muted-foreground' />
              </CardHeader>
              <CardContent>
                <div className='text-2xl font-bold'>{stat.value}</div>
                <p className='text-xs text-muted-foreground'>
                  <span className={stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}>{stat.change}</span> from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Content Area */}
        <div className='grid gap-4 md:grid-cols-2'>
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your recent actions and updates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='space-y-4'>
                {[1, 2, 3].map(i => (
                  <div key={i} className='flex items-center gap-4 p-3 rounded-lg bg-muted/50'>
                    <div className='size-10 rounded-full bg-primary/10 flex items-center justify-center'>
                      <Users className='size-5 text-primary' />
                    </div>
                    <div className='flex-1'>
                      <p className='text-sm font-medium'>Activity Item {i}</p>
                      <p className='text-xs text-muted-foreground'>2 hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common tasks and shortcuts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='grid gap-2'>
                <Button variant='outline' className='justify-start'>
                  <Users className='mr-2 size-4' />
                  Add New User
                </Button>
                <Button variant='outline' className='justify-start'>
                  <FileText className='mr-2 size-4' />
                  Create Document
                </Button>
                <Button variant='outline' className='justify-start'>
                  <Bell className='mr-2 size-4' />
                  Send Notification
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
