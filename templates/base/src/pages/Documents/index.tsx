import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Upload, Folder, MoreHorizontal } from 'lucide-react';
import { PageHeader } from '@/components/page-header';

const mockDocuments = [
  { id: 1, name: 'Project Proposal.pdf', type: 'PDF', size: '2.4 MB', updated: '2 hours ago' },
  { id: 2, name: 'Meeting Notes.docx', type: 'Word', size: '156 KB', updated: '1 day ago' },
  { id: 3, name: 'Budget Report.xlsx', type: 'Excel', size: '1.2 MB', updated: '3 days ago' },
  { id: 4, name: 'Design Assets.zip', type: 'Archive', size: '45 MB', updated: '1 week ago' },
];

const DocumentsPage = () => {
  return (
    <>
      <PageHeader
        title='Documents'
        description='Manage and organize your files'
        breadcrumbs={[{ label: 'Documents' }]}
        actions={
          <div className='flex gap-2'>
            <Button variant='outline'>
              <Folder className='mr-2 size-4' />
              New Folder
            </Button>
            <Button>
              <Upload className='mr-2 size-4' />
              Upload
            </Button>
          </div>
        }
      />

      <div className='p-6 space-y-6'>
        {/* Quick Stats */}
        <div className='grid gap-4 md:grid-cols-3'>
          <Card>
            <CardContent className='pt-6'>
              <div className='flex items-center gap-4'>
                <div className='size-12 rounded-lg bg-blue-500/10 flex items-center justify-center'>
                  <FileText className='size-6 text-blue-500' />
                </div>
                <div>
                  <p className='text-2xl font-bold'>128</p>
                  <p className='text-sm text-muted-foreground'>Total Documents</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className='pt-6'>
              <div className='flex items-center gap-4'>
                <div className='size-12 rounded-lg bg-green-500/10 flex items-center justify-center'>
                  <Folder className='size-6 text-green-500' />
                </div>
                <div>
                  <p className='text-2xl font-bold'>24</p>
                  <p className='text-sm text-muted-foreground'>Folders</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className='pt-6'>
              <div className='flex items-center gap-4'>
                <div className='size-12 rounded-lg bg-purple-500/10 flex items-center justify-center'>
                  <Upload className='size-6 text-purple-500' />
                </div>
                <div>
                  <p className='text-2xl font-bold'>1.2 GB</p>
                  <p className='text-sm text-muted-foreground'>Storage Used</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Documents List */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
            <CardDescription>Your recently accessed files</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='space-y-2'>
              {mockDocuments.map(doc => (
                <div key={doc.id} className='flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors'>
                  <div className='flex items-center gap-3'>
                    <div className='size-10 rounded-lg bg-muted flex items-center justify-center'>
                      <FileText className='size-5 text-muted-foreground' />
                    </div>
                    <div>
                      <p className='text-sm font-medium'>{doc.name}</p>
                      <p className='text-xs text-muted-foreground'>
                        {doc.type} • {doc.size}
                      </p>
                    </div>
                  </div>
                  <div className='flex items-center gap-4'>
                    <span className='text-xs text-muted-foreground'>{doc.updated}</span>
                    <Button variant='ghost' size='icon'>
                      <MoreHorizontal className='size-4' />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default DocumentsPage;
