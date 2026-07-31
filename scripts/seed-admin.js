const dns = require("dns");
try {
  if (dns.setDefaultResultOrder) {
    dns.setDefaultResultOrder("ipv4first");
  }
  dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
} catch (err) {
  // Ignore if custom DNS fails
}

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");

// Load .env file manually if process.env.MONGODB_URI is not set
function loadEnv() {
  if (process.env.MONGODB_URI) return;

  const envPath = path.resolve(process.cwd(), ".env");
  const envLocalPath = path.resolve(process.cwd(), ".env.local");

  const targetPath = fs.existsSync(envLocalPath) ? envLocalPath : fs.existsSync(envPath) ? envPath : null;

  if (targetPath) {
    const envContent = fs.readFileSync(targetPath, "utf-8");
    envContent.split("\n").forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
      if (match) {
        const key = match[1];
        let value = match[2] || "";
        if (value.length > 0 && value.startsWith('"') && value.endsWith('"')) {
          value = value.substring(1, value.length - 1);
        }
        process.env[key] = value.trim();
      }
    });
  }
}

loadEnv();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ Error: MONGODB_URI is not defined in .env or .env.local!");
  process.exit(1);
}

// User Schema matching models/User.js
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin", "manager"], default: "user" },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    profileComplete: { type: Boolean, default: false },
    employeeCode: { type: String },
    designation: { type: String },
    process: { type: String },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

// Admin details to seed
const ADMIN_NAME = process.env.SEED_ADMIN_NAME || "NexaMind Admin";
const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || "admin@nexamind.com";
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || "Admin@123456";

async function seedAdmin() {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB successfully!");

    const existingAdmin = await User.findOne({ email: ADMIN_EMAIL });

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    if (existingAdmin) {
      console.log(`ℹ️ User with email "${ADMIN_EMAIL}" already exists. Updating role to 'admin' and status to 'approved'...`);
      existingAdmin.role = "admin";
      existingAdmin.status = "approved";
      existingAdmin.password = hashedPassword;
      existingAdmin.profileComplete = true;
      await existingAdmin.save();
      console.log("🎉 Existing user updated to Admin successfully!");
    } else {
      console.log(`🚀 Creating new Admin user (${ADMIN_EMAIL})...`);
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
      console.log("🎉 Admin user created successfully!");
    }

    console.log("\n==============================================");
    console.log("🔑 ADMIN CREDENTIALS FOR LOGIN:");
    console.log("==============================================");
    console.log(`📧 Email    : ${ADMIN_EMAIL}`);
    console.log(`🔑 Password : ${ADMIN_PASSWORD}`);
    console.log(`🛡️ Role     : admin`);
    console.log(`Status   : approved`);
    console.log("==============================================\n");

  } catch (error) {
    console.error("❌ Error seeding admin user:", error);
  } finally {
    await mongoose.disconnect();
    console.log("👋 Disconnected from MongoDB.");
    process.exit(0);
  }
}

seedAdmin();
