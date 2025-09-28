import { createBrowserRouter } from "react-router";
import Home from "../features/home";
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
        element: <Home />,
      },
      {
        path: "/details/:status/:name",
        element: <DetailsScreen />,
      },
      {
        path: "/mypokemon",
        element: <MyPokemonScreen />,
      },
    ],
  },
  {
    path: "/battle/:name",
    element: <BattleScreen />,
  },
]);
