require("dotenv").config();

const bcrypt = require("bcryptjs");
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

async function seedUsers() {
  try {
    const users = [
      {
        name: "Employee User",
        email: "employee@test.com",
        password: "password123",
        role: "employee",
      },
      {
        name: "Manager User",
        email: "manager@test.com",
        password: "password123",
        role: "manager",
      },
      {
        name: "Admin User",
        email: "admin@test.com",
        password: "password123",
        role: "admin",
      },
    ];

    for (const user of users) {
      const hashedPassword = await bcrypt.hash(user.password, 10);

      await pool.query(
        `
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (email) DO NOTHING
        `,
        [
          user.name,
          user.email,
          hashedPassword,
          user.role,
        ]
      );
    }

    console.log("Users seeded successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedUsers();