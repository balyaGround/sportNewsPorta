console.log("CLOUD:", process.env.REACT_APP_CLOUDINARY_CLOUD);
console.log("PRESET:", process.env.REACT_APP_CLOUDINARY_PRESET);

export const uploadImageToCloudinary = async (file) => {
  const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD;
  const uploadPreset = process.env.REACT_APP_CLOUDINARY_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary env tidak terbaca");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  const data = await res.json();
  if (!res.ok) {
    console.error("Cloudinary error:", data);
    throw new Error("Upload image gagal");
  }

  return data.secure_url;
};
