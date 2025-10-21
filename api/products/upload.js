import cloudinary from "cloudinary";

cloudinary.v2.config({
	cloud_name: process.env.CLOUD_NAME,
	api_key: process.env.CLOUD_API_KEY,
	api_secret: process.env.CLOUD_API_SECRET,
});

export default async function handler(req, res) {
	if (req.method !== "POST")
		return res.status(405).json({ message: "Method not allowed" });

	try {
		const { image } = req.body; // base64 string
		if (!image) return res.status(400).json({ message: "No image provided" });

		const uploaded = await cloudinary.v2.uploader.upload(image, {
			folder: "products",
		});
		res.status(200).json({ url: uploaded.secure_url });
	} catch (err) {
		res.status(500).json({ message: err.message });
	}
}
