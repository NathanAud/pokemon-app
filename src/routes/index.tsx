import { createBrowserRouter } from "react-router";
import ListScreen from "../features/list";
import DetailsScreen from "../features/details";
import BattleScreen from "../features/battle";
import MyPokemonScreen from "../features/mypokemon";
import Layout from "../components/layout";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <ListScreen />,
      },
      {
        path: "/details/:status/:name",
        element: <DetailsScreen />,
      },
      {
        path: "/battle/:name",
        element: <BattleScreen />,
      },
      {
        path: "/mypokemon",
        element: <MyPokemonScreen />,
      },
    ],
  },
]);
