import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Layout from "@/components/layout/Layout";

import Home from "@/pages/Home";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Events from "@/pages/Events";
import Media from "@/pages/Media";
import Profile from "@/pages/Profile";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      
      {/* Wrap main routes in Layout */}
      <Route path="/:rest*">
        {(params) => (
            <Layout>
                <Switch>
                    <Route path="/" component={Home} />
                    <Route path="/events" component={Events} />
                    <Route path="/media" component={Media} />
                    <Route path="/profile" component={Profile} />
                    <Route component={NotFound} />
                </Switch>
            </Layout>
        )}
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
