import ReactDOM from "react-dom/client";
import App from "./App";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import DataDeletionPage from "./pages/DataDeletionPage";
import "./index.css";

const path = window.location.pathname.replace(/\/$/, "");
const page = path === "/privacy-policy"
  ? <PrivacyPolicyPage />
  : path === "/terms-of-service"
    ? <TermsOfServicePage />
    : path === "/data-deletion"
      ? <DataDeletionPage />
    : <App />;

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  page
);
