import { getServerSession } from "next-auth/next";
import { authOptions } from "../auth/[...nextauth]";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { IncomingForm } from 'formidable';
import { v2 as cloudinary } from 'cloudinary';

// Disable Next.js body parser for this route
export const config = {
  api: {
    bodyParser: false,
  },
};

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session || session.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden: Admins only" });
  }

  try {
    await connectDB();

    const form = new IncomingForm();

    const data = await new Promise((resolve, reject) => {
        form.parse(req, (err, fields, files) => {
            if (err) return reject(err);
            resolve({ fields, files });
        });
    });

    const { fields, files } = data;
    const { profileImage } = files;
    let newImageUrl = null;

    // 1. Handle Image Upload
    if (profileImage && profileImage[0]) {
      const result = await cloudinary.uploader.upload(profileImage[0].filepath, {
        folder: 'user_profiles',
        transformation: [{ width: 200, height: 200, crop: "fill", gravity: "face" }]
      });
      newImageUrl = result.secure_url;
    }

    // 2. Prepare data for MongoDB update
    const updateData = {};
    const customFields = {};

    // Define fields that are part of the main User schema and can be edited by the admin for themselves.
    // This is a security measure to prevent unwanted fields from being updated.
    const allowedUserFields = ['name', 'phone', 'currentCity', 'process', 'workLocation'];
    const predefinedKeys = Object.keys(User.schema.paths);

    for (const key in fields) {
      const value = Array.isArray(fields[key]) ? fields[key][0] : fields[key];
      if (allowedUserFields.includes(key) || predefinedKeys.includes(key)) {
        // Only update specific, safe, predefined fields
        if (['name', 'phone', 'currentCity', 'process', 'workLocation'].includes(key)) {
            updateData[key] = value;
        }
      } else {
        // Everything else is a custom field
        customFields[key] = value;
      }
    }

    if (newImageUrl) {
      updateData.profileImage = newImageUrl;
    }
    updateData.customFields = customFields;

    // 3. Update the user in the database
    await User.findOneAndUpdate({ email: session.user.email }, { $set: updateData });

    res.status(200).json({ message: "Profile updated successfully", newImageUrl: newImageUrl || session.user.profileImage });
  } catch (error) {
    console.error("Error updating admin profile:", error);
    res.status(500).json({ message: "Server error updating profile", error: error.message });
  }
}