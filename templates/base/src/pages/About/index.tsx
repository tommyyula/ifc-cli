import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
<% if (hasReactRouter) { %>
import { Link } from 'react-router-dom';
<% } %>

const AboutPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">About</CardTitle>
          <CardDescription>关于这个项目 / About this project</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-center text-muted-foreground">
            这是一个使用 create-project 脚手架创建的项目。
            <br />
            This project was created using the create-project scaffolding tool.
          </p>
          <div className="flex justify-center">
<% if (hasReactRouter) { %>
            <Button variant="outline" asChild>
              <Link to="/">Back to Home</Link>
            </Button>
<% } else { %>
            <Button variant="outline">Back</Button>
<% } %>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AboutPage;
