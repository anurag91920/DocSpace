
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const dns = require("node:dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

const demoUsers = [
  {
    name: "Anurag Chaurasiya",
    email: "anurag@docspace.demo",
    password: "Anurag@123"
  },
  {
    name: "Demo Collaborator",
    email: "collaborator@docspace.demo",
    password: "Collaborator@123"
  }
];

async function seedUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    for (const item of demoUsers) {
      const existing = await User.findOne({
        email: item.email
      });

      if (existing) {
        console.log(`Already exists: ${item.email}`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(
        item.password,
        12
      );

      await User.create({
        name: item.name,
        email: item.email,
        password: hashedPassword
      });

      console.log(`Created: ${item.email}`);
    }

    console.log("Demo users ready!");

  } catch (error) {
    console.error("Seed error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedUsers();
