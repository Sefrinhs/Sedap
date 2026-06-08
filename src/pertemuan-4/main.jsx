import { createRoot } from "react-dom/client";
import FrameworkList from './FrameworkList';
import Responsive from "./Responsive";
import FrameworkListSearchFilter from './FrameworkListSearchFilter';
import "./tailwindcss.css";

createRoot(document.getElementById("root"))
.render(
    <div>
        {/*<FrameworkList/>*/}
        {/*<FrameworkListSearchFilter/>*/}
        <Responsive/>
    </div>
)