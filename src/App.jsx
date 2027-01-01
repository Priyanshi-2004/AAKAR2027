import { RegisterProvider } from "./context/RegisterContext";
import RegistrationModal from "./components/RegistrationModal";
import Home from "./pages/Home";

export default function App({ start }) {
  return (
    <RegisterProvider modal={<RegistrationModal />}>
      <Home start={start} />
    </RegisterProvider>
  );
}
