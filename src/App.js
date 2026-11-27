import { Route, Switch, BrowserRouter as Router } from "react-router-dom";
import IDEScreen from "./pages/IDEScreen/IDEScreen";

function App() {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={IDEScreen} />
      </Switch>
    </Router>
  );
}

export default App;
