import { v2 as cloudinary } from "cloudinary";
import formidable from "formidable";

cloudinary.config({
	cloud_name: process.env.CLOUD_NAME,
	api_key: process.env.CLOUD_API_KEY,
	api_secret: process.env.CLOUD_API_SECRET,
});

export const config = {
	api: { bodyParser: false },
};

export default async function handler(req, res) {
	if (req.method !== "POST")
		return res.status(405).json({ message: "Method not allowed" });

	const form = new formidable.IncomingForm();
	form.parse(req, async (err, fields, files) => {
		if (err) return res.status(500).json({ message: err.message });

		try {
			const file = files.file || files.image; // match your frontend key
			if (!file) return res.status(400).json({ message: "No file uploaded" });

			const result = await cloudinary.uploader.upload(file.filepath, {
				folder: "products",
			});
			res.status(200).json({ url: result.secure_url });
		} catch (err) {
			res.status(500).json({ message: err.message });
		}
	});
}
