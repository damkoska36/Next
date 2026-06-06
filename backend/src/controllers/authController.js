const bcrypt = require("bcrypt");
const prisma = require("../config/prisma");
const generateToken = require("../utils/generateToken");

// ─── Helpers ────────────────────────────────────────────────────────────────

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const userPublicFields = {
  id: true,
  name: true,
  email: true,
  role: true,
  phone: true,
  location: true,
  createdAt: true,
  studentProfile: true,
  companyProfile: true,
};

// ─── POST /api/auth/register/student ────────────────────────────────────────

const registerStudent = async (req, res) => {
  const { name, email, password, phone, location } = req.body;

  // Validation
  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email address." });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "STUDENT",
        phone: phone || null,
        location: location || null,
        studentProfile: {
          create: {
            skills: [],
            profileCompletion: 0,
          },
        },
      },
      select: userPublicFields,
    });

    const token = generateToken(user.id);

    return res.status(201).json({ token, user });
  } catch (error) {
    console.error("registerStudent error:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

// ─── POST /api/auth/register/company ────────────────────────────────────────

const registerCompany = async (req, res) => {
  const { name, email, password, companyName, industry, phone, location } = req.body;

  // Validation
  if (!name || !email || !password || !companyName) {
    return res.status(400).json({
      message: "Name, email, password, and company name are required.",
    });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email address." });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters." });
  }

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "COMPANY",
        phone: phone || null,
        location: location || null,
        companyProfile: {
          create: {
            companyName,
            industry: industry || null,
            verified: false,
          },
        },
      },
      select: userPublicFields,
    });

    const token = generateToken(user.id);

    return res.status(201).json({ token, user });
  } catch (error) {
    console.error("registerCompany error:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

// ─── POST /api/auth/login ────────────────────────────────────────────────────

const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email address." });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        studentProfile: true,
        companyProfile: true,
      },
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = generateToken(user.id);

    // Don't send the hashed password back to the client
    const { password: _, ...userWithoutPassword } = user;

    return res.status(200).json({ token, user: userWithoutPassword });
  } catch (error) {
    console.error("login error:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

// ─── GET /api/auth/me ────────────────────────────────────────────────────────

const getMe = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: userPublicFields,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.error("getMe error:", error);
    return res.status(500).json({ message: "Internal server error." });
  }
};

module.exports = { registerStudent, registerCompany, login, getMe };
