import type { NextApiRequest, NextApiResponse } from "next";
import formidable from "formidable";
import fs from "fs";
import path from "path";

// Required for file upload support in Next.js API routes
export const config = {
  api: { bodyParser: false },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Only allow POST method
  if (req.method !== "POST") {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  // Ensure uploads directory exists
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  // Set up formidable for image upload handling
  const form = formidable({
    uploadDir,
    keepExtensions: true,
    maxFileSize: 5 * 1024 * 1024, // 5MB max size
    filter: (file: any) =>
      file.name === "image" && !!file.mimetype?.startsWith("image"),
  });

  let fields, files;
  try {
    [fields, files] = await new Promise<[any, any]>((resolve, reject) => {
      form.parse(req, (err: any, fields: any, files: any) => {
        if (err) reject(err);
        else resolve([fields, files]);
      });
    });
  } catch (err: any) {
    // Handle upload/parse errors
    return res.status(400).json({ error: err.message || "File upload failed" });
  }

  // Build image URL if uploaded
  let imageURL = null;
  if (files.image && files.image[0]) {
    imageURL = "/uploads/" + path.basename(files.image.filepath);
  }

  // TODO: Save to your database here using `fields` and `imageURL`

  // Success response
  return res.status(201).json({
    message: "Fundraiser created!",
    data: {
      ...fields,
      image: imageURL,
    },
  });
}
