import { useToast } from "../../context/ToastContext";
import Button from "../common/Button";

export default function ShareButton({ title }) {
  const toast = useToast();
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("Link kopiert.");
      }
    } catch {
      /* Teilen abgebrochen */
    }
  };
  return (
    <Button variant="secondary" icon="share" full onClick={share}>
      Teilen
    </Button>
  );
}
