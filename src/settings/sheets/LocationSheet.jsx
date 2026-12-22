import LocationInput from "@/components/common/LocationInput";
import ResponsiveModal from "@/components/my-ui/Sheet";
import useAuth from "@/hooks/useAuth";
import { MapPin} from "lucide-react";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";


const LocationSheet = ({ open, onClose }) => {
  const { user, changeLocation, updateLocationError } = useAuth();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({ defaultValues: { location: null } });

  // useEffect(() => {
  //   if (open) {
  //     reset({ location: user?.location ?? null });
  //     setSaved(false); 
  //     setError(null);
  //   }
  // }, [open, user?.location, reset]);

  const handleClose = () => {
    setError(null);
    setSaved(false);
    onClose();
  };

  const onSubmit = async (data) => {
    setError(null);
    try {
      console.log("data", data)
      await changeLocation(data);
      setSaved(true);
      setTimeout(handleClose, 1200);
    } catch (err) {
      console.log(err?.response?.data);
      setError(
        err?.response?.data?.message ||
          updateLocationError ||
          "Something went wrong. Please try again."
      );
    }
  };

  return (
    <ResponsiveModal open={open} onClose={handleClose}>
      <div className="px-5 pt-5 pb-2">
        <div className="w-[52px] h-[52px] rounded-full bg-[#FAECE7] flex items-center justify-center mx-auto mt-2 mb-3.5">
          <MapPin className="w-6 h-6 text-[#993C1D]" />
        </div>

        <p className="text-[17px] font-medium text-[#1a1814] text-center mb-4">
          Update location
        </p>

        <form handleSubmit={onSubmit}>
          {open && (
            <Controller
              name="location"
              control={control}
              rules={{ required: "Select a location from the suggestions" }}
              render={({ field, fieldState }) => (
                <LocationInput
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                />
              )}
            />
          )}

          {error && <p className="text-xs text-red-600 mt-2">{error}</p>}

          <button
            type="button"
            onClick={handleSubmit(onSubmit)}
            disabled={isSubmitting || saved}
            className={`w-full p-3.5 rounded-[10px] text-[13px] font-medium text-white border-none mt-3 mb-2.5 transition-colors duration-300 ${
              saved
                ? "bg-[#1D9E75] cursor-default"
                : isSubmitting
                  ? "bg-[#1a1814]/40 cursor-not-allowed"
                  : "bg-[#1a1814] cursor-pointer"
            }`}
          >
            {saved ? "Saved!" : isSubmitting ? "Saving…" : "Save location"}
          </button>
        </form>

        <button
          type="button"
          onClick={handleClose}
          className="w-full p-3.5 rounded-[10px] text-[13px] font-medium text-[#1a1814] cursor-pointer mb-2 bg-transparent"
          style={{ border: "0.5px solid rgba(0,0,0,.15)" }}
        >
          Cancel
        </button>
      </div>
    </ResponsiveModal>
  );
};

export default LocationSheet;

