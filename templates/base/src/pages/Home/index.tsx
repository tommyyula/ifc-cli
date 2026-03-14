import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
<% if (hasReactRouter) { %>
import { Link } from 'react-router-dom';
<% } %>

const HomePage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Welcome to <%= projectName %></CardTitle>
          <CardDescription>React + TypeScript + Vite + Tailwind CSS + shadcn/ui</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-center text-muted-foreground">
            开始构建你的下一个项目吧！
            <br />
            Start building your next project!
          </p>
          <div className="flex justify-center gap-4">
            <Button>Get Started</Button>
<% if (hasReactRouter) { %>
            <Button variant="outline" asChild>
              <Link to="/about">About</Link>
            </Button>
<% } %>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HomePage;
