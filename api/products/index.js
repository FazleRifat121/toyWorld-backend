import clientPromise from "@/utils/db";

export default async function handler(req, res) {
	const client = await clientPromise;
	const db = client.db("toy-world");
	const collection = db.collection("products");

	if (req.method === "GET") {
		const products = await collection.find({}).toArray();
		return res.status(200).json(products);
	}

	if (req.method === "POST") {
		const { title, description, price, category, images } = req.body;

		if (
			!title ||
			!description ||
			!price ||
			!category ||
			!images ||
			!images.length
		)
			return res
				.status(400)
				.json({ success: false, message: "All fields required" });

		const product = {
			title,
			description,
			price,
			category,
			images,
			createdAt: new Date(),
		};
		await collection.insertOne(product);
		return res.status(201).json({ success: true, product });
	}

	res.status(405).json({ message: "Method not allowed" });
}
