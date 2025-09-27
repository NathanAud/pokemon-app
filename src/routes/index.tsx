import { createBrowserRouter } from "react-router";
import ListScreen from "../features/list";
import DetailsScreen from "../features/details";
import BattleScreen from "../features/battle";

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <ListScreen/>
    },
    {
        path: "/details/:name",
        element: <DetailsScreen/>
    },
    {
        path: "/battle/:name",
        element: <BattleScreen/>
    }
])