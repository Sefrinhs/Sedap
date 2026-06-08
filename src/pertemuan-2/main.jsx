import { createRoot } from "react-dom/client";
import HelloWorld from "./HelloWorld";
import Container from "./Container";
import "./custom.css";

const root = createRoot(document.getElementById("root")).render(
  <div>
    <Container>
        <HelloWorld />
    </Container>
  </div>
)
