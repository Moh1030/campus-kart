import { useRef } from "react";
import { X, ImagePlus } from "lucide-react";
import Card from "../../ui/Card";

export default function ImageUploader({ images, setImages, maxImages = 4 }) {
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const files = Array.from(e.target.files);

    const updated = [...images, ...files].slice(0, maxImages);

    setImages(updated);
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <label className="text-sm font-semibold text-gray-700">Photos</label>

      <Card
        className="cursor-pointer border-2 border-dashed border-gray-300 hover:border-orange-400"
        hover={false}
      >
        <button
          type="button"
          onClick={() => inputRef.current.click()}
          className="flex w-full flex-col items-center gap-3 py-8"
        >
          <ImagePlus size={42} className="text-orange-500" />

          <p className="font-medium">Upload Images</p>

          <span className="text-sm text-gray-500">
            Maximum {maxImages} images
          </span>
        </button>

        <input
          ref={inputRef}
          type="file"
          hidden
          multiple
          accept="image/*"
          onChange={handleChange}
        />
      </Card>

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {images.map((image, index) => (
            <div key={index} className="relative overflow-hidden rounded-xl">
              <img
                src={URL.createObjectURL(image)}
                alt=""
                className="h-28 w-full object-cover"
              />

              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute right-2 top-2 rounded-full bg-white p-1 shadow"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
