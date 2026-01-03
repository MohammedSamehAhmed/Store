import { createBrowserRouter } from "react-router-dom";
import Home from "./Home";
import Item from "./Components/Item/Item";
import Frist from "./Components/First/Frist"

const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/f",
    element: <Frist />,
  },
  {
    path: "/item/:id",
    element: <Item />,
  },
]);
export default myRouter;
