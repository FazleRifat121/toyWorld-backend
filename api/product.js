import { connectToDatabase } from "../utils/db";

export default async function handler(req, res) {
	const { db } = await connectToDatabase();

	if (req.method === "GET") {
		const products = await db.collection("products").find({}).toArray();
		return res.status(200).json(products);
	}

	if (req.method === "POST") {
		const { title, description, price, category, images } = req.body;
		if (!title || !description || !price || !category || !images?.length)
			return res.status(400).json({ message: "All fields required" });

		const product = await db.collection("products").insertOne({
			title,
			description,
			price,
			category,
			images,
			createdAt: new Date(),
		});

		return res.status(201).json({ success: true, product });
	}

	res.status(405).json({ message: "Method not allowed" });
}
