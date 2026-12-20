import { Outlet } from "react-router-dom";
import Header from "./Header";

const App = () => {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
            <Header />
            <Outlet />
        </div>
    );
};

export default App;
