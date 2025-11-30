import logo from "./logo.png";
import landing from "./landing.png"; 
import login from "./login.png";
import { Coins, FunnelPlus, LayoutDashboard, List, Wallet } from "lucide-react";

export const assets = {
  logo,
  landing,
  login,
};
export const SIDE_BAR_DATA = [
    {
        id: "01",
        label: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard",
    },
    {
        id: "02",
        label: "Category",
        icon: List,
        path: "/category",
    },
    {
        id: "03",
        label: "Income",
        icon: Wallet,
        path: "/income",
    },
    {
        id: "04",
        label: "Expense",
        icon: Coins,
        path: "/expense",
    },
    {
        id: "05",
        label: "Filters",
        icon: FunnelPlus,
        path: "/filter",
    },
];