import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className='flex min-h-svh flex-col items-center justify-center p-4'>
      <div className='text-center space-y-6'>
        <div className='space-y-2'>
          <h1 className='text-9xl font-bold text-muted-foreground/20'>404</h1>
          <h2 className='text-2xl font-bold'>Page Not Found</h2>
          <p className='text-muted-foreground max-w-md'>
            Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.
          </p>
        </div>
        <div className='flex items-center justify-center gap-4'>
          <Button variant='outline' onClick={() => window.history.back()}>
            <ArrowLeft className='mr-2 size-4' />
            Go Back
          </Button>
          <Button asChild>
            <Link to='/'>
              <Home className='mr-2 size-4' />
              Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
