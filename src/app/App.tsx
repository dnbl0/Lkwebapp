import { Shell } from "./components/Shell";
import { Toaster } from "sonner";

export default function App() {
  return (
    <div className="size-full">
      <Shell />
      <Toaster position="bottom-right" />
    </div>
  );
}
