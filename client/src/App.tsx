import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import HowToOrder from "./pages/HowToOrder";
import Delivery from "./pages/Delivery";
import Contact from "./pages/Contact";
import ProductDetail from "./pages/ProductDetail";

function Router() {
  return (
    <>
      <Header />
      <Switch>
        <Route path={"\\"} component={Home} />
        <Route path={"/shop"} component={Shop} />
        <Route path={"/about"} component={About} />
        <Route path={"/how-to-order"} component={HowToOrder} />
        <Route path={"/delivery"} component={Delivery} />
        <Route path={"/contact"} component={Contact} />
        <Route path={"/product/:id"} component={ProductDetail} />
        <Route path={"/404"} component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
