const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // ─── Clear existing data (order matters due to foreign keys) ────────────────
  await prisma.application.deleteMany();
  await prisma.jobListing.deleteMany();
  await prisma.companyProfile.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.user.deleteMany();

  const saltRounds = 10;

  // ─── Admin ──────────────────────────────────────────────────────────────────
  await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@nextstep.com",
      password: await bcrypt.hash("admin123", saltRounds),
      role: "ADMIN",
    },
  });

  // ─── Students ───────────────────────────────────────────────────────────────
  const student1 = await prisma.user.create({
    data: {
      name: "Ana Petrova",
      email: "ana.petrova@student.com",
      password: await bcrypt.hash("student123", saltRounds),
      role: "STUDENT",
      phone: "+389 70 100 001",
      location: "Skopje, Macedonia",
      studentProfile: {
        create: {
          bio: "Computer Science student passionate about web development.",
          education: "Faculty of Computer Science, UKIM — 3rd year",
          skills: ["JavaScript", "React", "Node.js", "CSS"],
          experience: "Internship at StartupMK (summer 2024)",
          linkedinUrl: "https://linkedin.com/in/anapetrova",
          githubUrl: "https://github.com/anapetrova",
          profileCompletion: 80,
        },
      },
    },
    include: { studentProfile: true },
  });

  const student2 = await prisma.user.create({
    data: {
      name: "Marko Iliev",
      email: "marko.iliev@student.com",
      password: await bcrypt.hash("student123", saltRounds),
      role: "STUDENT",
      phone: "+389 70 100 002",
      location: "Bitola, Macedonia",
      studentProfile: {
        create: {
          bio: "Design & development student who loves building clean UIs.",
          education: "Faculty of Technical Sciences, UKLO — 2nd year",
          skills: ["Figma", "React", "Tailwind CSS", "TypeScript"],
          experience: "Freelance designer for local businesses",
          linkedinUrl: "https://linkedin.com/in/markoiliev",
          portfolioUrl: "https://markoiliev.dev",
          profileCompletion: 65,
        },
      },
    },
    include: { studentProfile: true },
  });

  const student3 = await prisma.user.create({
    data: {
      name: "Elena Stojanova",
      email: "elena.stojanova@student.com",
      password: await bcrypt.hash("student123", saltRounds),
      role: "STUDENT",
      phone: "+389 70 100 003",
      location: "Skopje, Macedonia",
      studentProfile: {
        create: {
          bio: "Data science enthusiast learning machine learning.",
          education: "Faculty of Natural Sciences, UKIM — 4th year",
          skills: ["Python", "SQL", "Pandas", "Scikit-learn"],
          experience: "Research assistant at university lab",
          linkedinUrl: "https://linkedin.com/in/elenastojanova",
          githubUrl: "https://github.com/elenastoj",
          profileCompletion: 90,
        },
      },
    },
    include: { studentProfile: true },
  });

  // ─── Companies ──────────────────────────────────────────────────────────────
  const company1 = await prisma.user.create({
    data: {
      name: "TechNova HR",
      email: "hr@technova.com",
      password: await bcrypt.hash("company123", saltRounds),
      role: "COMPANY",
      location: "Skopje, Macedonia",
      companyProfile: {
        create: {
          companyName: "TechNova",
          industry: "Software Development",
          description:
            "TechNova builds innovative SaaS products for SMEs across the Balkans.",
          website: "https://technova.com",
          location: "Skopje, Macedonia",
          verified: true,
        },
      },
    },
    include: { companyProfile: true },
  });

  const company2 = await prisma.user.create({
    data: {
      name: "DataStream HR",
      email: "hr@datastream.io",
      password: await bcrypt.hash("company123", saltRounds),
      role: "COMPANY",
      location: "Skopje, Macedonia",
      companyProfile: {
        create: {
          companyName: "DataStream",
          industry: "Data Analytics",
          description:
            "DataStream helps enterprises make sense of their data with real-time analytics.",
          website: "https://datastream.io",
          location: "Skopje, Macedonia",
          verified: true,
        },
      },
    },
    include: { companyProfile: true },
  });

  const company3 = await prisma.user.create({
    data: {
      name: "DesignHub HR",
      email: "hr@designhub.co",
      password: await bcrypt.hash("company123", saltRounds),
      role: "COMPANY",
      location: "Ohrid, Macedonia",
      companyProfile: {
        create: {
          companyName: "DesignHub",
          industry: "UI/UX Design",
          description:
            "DesignHub is a creative agency focused on user-centered digital products.",
          website: "https://designhub.co",
          location: "Ohrid, Macedonia",
          verified: false,
        },
      },
    },
    include: { companyProfile: true },
  });

  // ─── Job Listings ────────────────────────────────────────────────────────────
  const job1 = await prisma.jobListing.create({
    data: {
      companyId: company1.companyProfile.id,
      title: "Frontend Developer Intern",
      description:
        "Join our frontend team and help build modern React applications for real clients.",
      requirements: "Basic knowledge of React and JavaScript. Git experience.",
      responsibilities:
        "Build UI components, fix bugs, participate in code reviews.",
      benefits: "Paid internship, mentorship, certificate.",
      location: "Skopje, Macedonia",
      type: "INTERNSHIP",
      workMode: "HYBRID",
      skillsRequired: ["React", "JavaScript", "CSS"],
      deadline: new Date("2026-08-01"),
      status: "APPROVED",
    },
  });

  const job2 = await prisma.jobListing.create({
    data: {
      companyId: company1.companyProfile.id,
      title: "Node.js Backend Developer",
      description:
        "We are looking for a part-time Node.js developer to help maintain our API services.",
      requirements: "Experience with Node.js and REST APIs. PostgreSQL is a plus.",
      responsibilities: "Develop and maintain Express API endpoints.",
      benefits: "Flexible hours, remote work, competitive pay.",
      location: "Remote",
      type: "PART_TIME",
      workMode: "REMOTE",
      skillsRequired: ["Node.js", "Express", "PostgreSQL"],
      deadline: new Date("2026-07-15"),
      status: "APPROVED",
    },
  });

  const job3 = await prisma.jobListing.create({
    data: {
      companyId: company1.companyProfile.id,
      title: "Full Stack Developer",
      description:
        "Full-time role for a skilled full-stack developer to join our growing product team.",
      requirements: "2+ years experience with React and Node.js.",
      responsibilities: "Lead feature development, mentor junior devs.",
      benefits: "Health insurance, 25 days leave, team events.",
      location: "Skopje, Macedonia",
      type: "FULL_TIME",
      workMode: "ONSITE",
      skillsRequired: ["React", "Node.js", "TypeScript", "PostgreSQL"],
      deadline: new Date("2026-09-01"),
      status: "APPROVED",
    },
  });

  const job4 = await prisma.jobListing.create({
    data: {
      companyId: company2.companyProfile.id,
      title: "Data Analyst Intern",
      description:
        "Assist our analytics team in building dashboards and processing large datasets.",
      requirements: "Knowledge of Python or SQL. Statistics background helpful.",
      responsibilities: "Clean data, build reports, assist senior analysts.",
      benefits: "Paid internship, real project exposure.",
      location: "Skopje, Macedonia",
      type: "INTERNSHIP",
      workMode: "HYBRID",
      skillsRequired: ["Python", "SQL", "Pandas"],
      deadline: new Date("2026-07-30"),
      status: "APPROVED",
    },
  });

  const job5 = await prisma.jobListing.create({
    data: {
      companyId: company2.companyProfile.id,
      title: "Machine Learning Engineer",
      description:
        "Work on predictive models that power our analytics platform.",
      requirements: "Experience with scikit-learn, TensorFlow or PyTorch.",
      responsibilities: "Build, train, and deploy ML models.",
      benefits: "Remote-first, competitive salary, learning budget.",
      location: "Remote",
      type: "FULL_TIME",
      workMode: "REMOTE",
      skillsRequired: ["Python", "Machine Learning", "TensorFlow"],
      deadline: new Date("2026-10-01"),
      status: "PENDING",
    },
  });

  const job6 = await prisma.jobListing.create({
    data: {
      companyId: company3.companyProfile.id,
      title: "UI/UX Design Intern",
      description:
        "Join our design team and help create beautiful, user-friendly interfaces.",
      requirements: "Figma proficiency. Portfolio required.",
      responsibilities: "Create wireframes, prototypes, and final designs.",
      benefits: "Portfolio projects, mentorship from senior designers.",
      location: "Ohrid, Macedonia",
      type: "INTERNSHIP",
      workMode: "ONSITE",
      skillsRequired: ["Figma", "UI Design", "Prototyping"],
      deadline: new Date("2026-08-15"),
      status: "APPROVED",
    },
  });

  const job7 = await prisma.jobListing.create({
    data: {
      companyId: company3.companyProfile.id,
      title: "React Developer (Part-time)",
      description:
        "Help us implement designs into polished React components.",
      requirements: "React, CSS, attention to detail.",
      responsibilities: "Turn Figma designs into pixel-perfect React code.",
      benefits: "Flexible schedule, remote work option.",
      location: "Ohrid, Macedonia",
      type: "PART_TIME",
      workMode: "HYBRID",
      skillsRequired: ["React", "CSS", "Figma"],
      deadline: new Date("2026-07-20"),
      status: "APPROVED",
    },
  });

  const job8 = await prisma.jobListing.create({
    data: {
      companyId: company2.companyProfile.id,
      title: "Junior SQL Developer",
      description:
        "Support our data team with database queries and reporting tasks.",
      requirements: "SQL knowledge, attention to data accuracy.",
      responsibilities: "Write SQL queries, create reports, assist data team.",
      benefits: "Training provided, stable working hours.",
      location: "Skopje, Macedonia",
      type: "FULL_TIME",
      workMode: "ONSITE",
      skillsRequired: ["SQL", "PostgreSQL", "Data Analysis"],
      deadline: new Date("2026-09-15"),
      status: "APPROVED",
    },
  });

  // ─── Applications ────────────────────────────────────────────────────────────
  await prisma.application.createMany({
    data: [
      {
        studentId: student1.studentProfile.id,
        jobId: job1.id,
        coverLetter: "I am very excited about this internship opportunity...",
        status: "SHORTLISTED",
      },
      {
        studentId: student1.studentProfile.id,
        jobId: job2.id,
        coverLetter: "I have been working with Node.js for a year and...",
        status: "SUBMITTED",
      },
      {
        studentId: student2.studentProfile.id,
        jobId: job6.id,
        coverLetter: "Design is my passion and I have attached my portfolio...",
        status: "REVIEWED",
      },
      {
        studentId: student2.studentProfile.id,
        jobId: job7.id,
        coverLetter: "I love converting Figma designs into clean code...",
        status: "ACCEPTED",
      },
      {
        studentId: student3.studentProfile.id,
        jobId: job4.id,
        coverLetter: "I have hands-on experience with Python and Pandas...",
        status: "SHORTLISTED",
      },
      {
        studentId: student3.studentProfile.id,
        jobId: job8.id,
        coverLetter: "SQL is one of my strongest skills and I am eager to...",
        status: "SUBMITTED",
      },
      {
        studentId: student1.studentProfile.id,
        jobId: job3.id,
        coverLetter: "I am ready to take on a full-time full-stack role...",
        status: "REJECTED",
      },
    ],
  });

  console.log("Seeding complete.");
  console.log("─────────────────────────────────────────");
  console.log("Admin:     admin@nextstep.com      / admin123");
  console.log("Student 1: ana.petrova@student.com / student123");
  console.log("Student 2: marko.iliev@student.com / student123");
  console.log("Student 3: elena.stojanova@student.com / student123");
  console.log("Company 1: hr@technova.com         / company123");
  console.log("Company 2: hr@datastream.io        / company123");
  console.log("Company 3: hr@designhub.co         / company123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
