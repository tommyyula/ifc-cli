import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bell, Check, Trash2, Settings } from 'lucide-react';
import { PageHeader } from '@/components/page-header';

const mockNotifications = [
  { id: 1, title: 'New user registered', message: 'John Doe has joined the platform', time: '5 minutes ago', read: false },
  { id: 2, title: 'Document uploaded', message: 'Project Proposal.pdf was uploaded', time: '1 hour ago', read: false },
  { id: 3, title: 'System update', message: 'New features are now available', time: '2 hours ago', read: true },
  { id: 4, title: 'Task completed', message: 'Weekly report has been generated', time: '1 day ago', read: true },
];

const NotificationsPage = () => {
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  return (
    <>
      <PageHeader
        title='Notifications'
        description={`You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`}
        breadcrumbs={[{ label: 'Notifications' }]}
        actions={
          <div className='flex gap-2'>
            <Button variant='outline'>
              <Check className='mr-2 size-4' />
              Mark all as read
            </Button>
            <Button variant='outline' size='icon'>
              <Settings className='size-4' />
            </Button>
          </div>
        }
      />

      <div className='p-6 space-y-6'>
        {/* Notifications List */}
        <Card>
          <CardHeader>
            <CardTitle>All Notifications</CardTitle>
            <CardDescription>Stay updated with the latest activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='space-y-2'>
              {mockNotifications.map(notification => (
                <div
                  key={notification.id}
                  className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
                    notification.read ? 'bg-background' : 'bg-muted/50'
                  }`}>
                  <div
                    className={`size-10 rounded-full flex items-center justify-center ${notification.read ? 'bg-muted' : 'bg-primary/10'}`}>
                    <Bell className={`size-5 ${notification.read ? 'text-muted-foreground' : 'text-primary'}`} />
                  </div>
                  <div className='flex-1 min-w-0'>
                    <div className='flex items-center gap-2'>
                      <p className='text-sm font-medium'>{notification.title}</p>
                      {!notification.read && <span className='size-2 rounded-full bg-primary' />}
                    </div>
                    <p className='text-sm text-muted-foreground'>{notification.message}</p>
                    <p className='text-xs text-muted-foreground mt-1'>{notification.time}</p>
                  </div>
                  <div className='flex gap-1'>
                    {!notification.read && (
                      <Button variant='ghost' size='icon' className='size-8'>
                        <Check className='size-4' />
                      </Button>
                    )}
                    <Button variant='ghost' size='icon' className='size-8 text-destructive hover:text-destructive'>
                      <Trash2 className='size-4' />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Empty State (hidden when there are notifications) */}
        {mockNotifications.length === 0 && (
          <Card>
            <CardContent className='flex flex-col items-center justify-center py-12'>
              <div className='size-16 rounded-full bg-muted flex items-center justify-center mb-4'>
                <Bell className='size-8 text-muted-foreground' />
              </div>
              <h3 className='text-lg font-medium'>No notifications</h3>
              <p className='text-sm text-muted-foreground'>You are all caught up!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
};

export default NotificationsPage;
