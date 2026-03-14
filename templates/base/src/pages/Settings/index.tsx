import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTheme } from '@/components/theme-provider';
import { Sun, Moon, Monitor } from 'lucide-react';
import { PageHeader } from '@/components/page-header';

const SettingsPage = () => {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <PageHeader title='Settings' description='Manage your application preferences' breadcrumbs={[{ label: 'Settings' }]} />

      <div className='p-6 space-y-6'>
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='grid gap-4 md:grid-cols-2'>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Name</label>
                <Input placeholder='Your name' defaultValue='Admin User' />
              </div>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Email</label>
                <Input placeholder='Your email' defaultValue='admin@example.com' />
              </div>
            </div>
            <Button>Save Changes</Button>
          </CardContent>
        </Card>

        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize the look and feel of the application</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              <div>
                <label className='text-sm font-medium'>Theme</label>
                <p className='text-sm text-muted-foreground mb-3'>Select your preferred theme</p>
                <div className='flex gap-2'>
                  <Button variant={theme === 'light' ? 'default' : 'outline'} onClick={() => setTheme('light')} className='flex-1'>
                    <Sun className='mr-2 size-4' />
                    Light
                  </Button>
                  <Button variant={theme === 'dark' ? 'default' : 'outline'} onClick={() => setTheme('dark')} className='flex-1'>
                    <Moon className='mr-2 size-4' />
                    Dark
                  </Button>
                  <Button variant={theme === 'system' ? 'default' : 'outline'} onClick={() => setTheme('system')} className='flex-1'>
                    <Monitor className='mr-2 size-4' />
                    System
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Configure how you receive notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {['Email notifications', 'Push notifications', 'Weekly digest'].map(item => (
                <div key={item} className='flex items-center justify-between p-3 rounded-lg border'>
                  <span className='text-sm font-medium'>{item}</span>
                  <Button variant='outline' size='sm'>
                    Configure
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className='border-destructive/50'>
          <CardHeader>
            <CardTitle className='text-destructive'>Danger Zone</CardTitle>
            <CardDescription>Irreversible and destructive actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='flex items-center justify-between p-3 rounded-lg border border-destructive/50'>
              <div>
                <p className='text-sm font-medium'>Delete Account</p>
                <p className='text-xs text-muted-foreground'>Permanently delete your account and all data</p>
              </div>
              <Button variant='destructive' size='sm'>
                Delete
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default SettingsPage;
