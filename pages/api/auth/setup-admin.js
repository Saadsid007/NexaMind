import { connectDB } from "../../../lib/mongodb";
import User from "../../../models/User";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  // Admin Credentials
  const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || "admin@nexamind.com";
  const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || "admin@123";
  const ADMIN_NAME = process.env.SEED_ADMIN_NAME || "NexaMind Admin";

  try {
    await connectDB();

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);
    let existingAdmin = await User.findOne({ email: ADMIN_EMAIL });

    let statusMessage = "";

    if (existingAdmin) {
      existingAdmin.role = "admin";
      existingAdmin.status = "approved";
      existingAdmin.password = hashedPassword;
      existingAdmin.profileComplete = true;
      await existingAdmin.save();
      statusMessage = "Admin user updated with approved role and latest credentials!";
    } else {
      await User.create({
        name: ADMIN_NAME,
        email: ADMIN_EMAIL,
        password: hashedPassword,
        role: "admin",
        status: "approved",
        profileComplete: true,
        employeeCode: "NEXA-ADM-001",
        designation: "System Administrator",
        process: "Management",
      });
      statusMessage = "Admin user created successfully!";
    }

    // Check if client accepts HTML (browser navigation)
    const acceptsHtml = req.headers.accept && req.headers.accept.includes("text/html");

    if (acceptsHtml) {
      res.setHeader("Content-Type", "text/html");
      return res.status(200).send(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>Admin Seed Status - NexaMind Technologies</title>
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; display: flex; justify-content: center; items-align: center; min-height: 100vh; margin: 0; padding: 20px; box-sizing: border-box; }
            .card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 32px; max-width: 480px; width: 100%; text-align: center; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5); }
            .badge { display: inline-block; background: rgba(16, 185, 129, 0.2); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3); padding: 4px 12px; border-radius: 9999px; font-size: 14px; margin-bottom: 16px; font-weight: 600; }
            h1 { font-size: 24px; margin-bottom: 8px; color: #ffffff; }
            p { color: #94a3b8; font-size: 14px; line-height: 1.5; margin-bottom: 24px; }
            .credentials { background: #0f172a; border: 1px border-slate-700; border-radius: 12px; padding: 16px; text-align: left; margin-bottom: 24px; }
            .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #1e293b; }
            .row:last-child { border-bottom: none; }
            .label { color: #64748b; font-size: 13px; font-weight: 500; }
            .val { color: #38bdf8; font-family: monospace; font-size: 14px; font-weight: 600; }
            .btn { display: inline-block; width: 100%; background: #2563eb; color: white; text-decoration: none; padding: 12px 0; border-radius: 8px; font-weight: 600; transition: background 0.2s; box-sizing: border-box; }
            .btn:hover { background: #1d4ed8; }
          </style>
        </head>
        <body>
          <div class="card">
            <span class="badge">✓ ${statusMessage}</span>
            <h1>NexaMind Admin Account Ready</h1>
            <p>You can now log in to the NexaMind Technologies Employee Portal with the following Admin credentials:</p>
            <div class="credentials">
              <div class="row"><span class="label">Email:</span><span class="val">${ADMIN_EMAIL}</span></div>
              <div class="row"><span class="label">Password:</span><span class="val">${ADMIN_PASSWORD}</span></div>
              <div class="row"><span class="label">Role:</span><span class="val">admin</span></div>
              <div class="row"><span class="label">Status:</span><span class="val">approved</span></div>
            </div>
            <a href="/login" class="btn">Go to Login Page →</a>
          </div>
        </body>
        </html>
      `);
    }

    return res.status(200).json({
      success: true,
      message: statusMessage,
      credentials: {
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        role: "admin",
        status: "approved"
      }
    });

  } catch (error) {
    console.error("Error setting up admin:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
}
