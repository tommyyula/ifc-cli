import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus, MoreHorizontal } from 'lucide-react';
import { PageHeader } from '@/components/page-header';

const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Editor', status: 'Active' },
];

const UsersPage = () => {
  return (
    <>
      <PageHeader
        title='Users'
        description='Manage your application users'
        breadcrumbs={[{ label: 'Users' }]}
        actions={
          <Button>
            <Plus className='mr-2 size-4' />
            Add User
          </Button>
        }
      />

      <div className='p-6 space-y-6'>
        {/* Search and Filters */}
        <Card>
          <CardContent className='pt-6'>
            <div className='flex items-center gap-4'>
              <div className='relative flex-1'>
                <Search className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
                <Input placeholder='Search users...' className='pl-9' />
              </div>
              <Button variant='outline'>Filters</Button>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Users</CardTitle>
            <CardDescription>A list of all users in your application</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='rounded-md border'>
              <table className='w-full'>
                <thead>
                  <tr className='border-b bg-muted/50'>
                    <th className='p-3 text-left text-sm font-medium'>Name</th>
                    <th className='p-3 text-left text-sm font-medium'>Email</th>
                    <th className='p-3 text-left text-sm font-medium'>Role</th>
                    <th className='p-3 text-left text-sm font-medium'>Status</th>
                    <th className='p-3 text-left text-sm font-medium'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {mockUsers.map(user => (
                    <tr key={user.id} className='border-b'>
                      <td className='p-3 text-sm font-medium'>{user.name}</td>
                      <td className='p-3 text-sm text-muted-foreground'>{user.email}</td>
                      <td className='p-3 text-sm'>{user.role}</td>
                      <td className='p-3'>
                        <span
                          className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                            user.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-gray-500/10 text-gray-500'
                          }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className='p-3'>
                        <Button variant='ghost' size='icon'>
                          <MoreHorizontal className='size-4' />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default UsersPage;
