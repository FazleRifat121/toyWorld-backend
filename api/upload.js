import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
	cloud_name: process.env.CLOUD_NAME,
	api_key: process.env.CLOUD_API_KEY,
	api_secret: process.env.CLOUD_API_SECRET,
});

export default async function handler(req, res) {
	if (req.method === "POST") {
		try {
			const { image } = req.body; // base64 string
			const uploaded = await cloudinary.uploader.upload(image, {
				folder: "products",
			});
			return res.status(200).json({ url: uploaded.secure_url });
		} catch (err) {
			return res.status(500).json({ error: err.message });
		}
	}
	res.status(405).json({ message: "Method not allowed" });
}
