import { createBrowserRouter } from "react-router";
import ListScreen from "../features/list";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <ListScreen/>
    }
])