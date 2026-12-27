import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";

/** Confirms a new card once, when the secure card page sends the member back with ?card=updated. */
export function useCardUpdatedNotice(message: string) {
  const [searchParams, setSearchParams] = useSearchParams();
  const updated = searchParams.get("card") === "updated";

  useEffect(() => {
    if (!updated) return;
    toast.success(message, { id: "card-updated" });
    setSearchParams(
      (previous) => {
        previous.delete("card");
        return previous;
      },
      { replace: true },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updated]);
}
