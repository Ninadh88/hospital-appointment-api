
import "dotenv/config";
import prisma from "./lib/prisma.js";

async function main() {
  console.log("Seeding database...");

  // Create sample patients
  const patient1 = await prisma.patient.upsert({
    where: { email: "arjun@example.com" },
    update: {},
    create: {
      name: "Arjun Kumar",
      email: "arjun@example.com",
      phone: "9876543210",
      dateOfBirth: new Date("2002-05-15"),
    },
  });

  const patient2 = await prisma.patient.upsert({
    where: { email: "priya@example.com" },
    update: {},
    create: {
      name: "Priya Sharma",
      email: "priya@example.com",
      phone: "9876543211",
      dateOfBirth: new Date("2001-08-20"),
    },
  });

  // Create sample doctors
  const doctor1 = await prisma.doctor.upsert({
    where: { email: "doctor.rajesh@example.com" },
    update: {},
    create: {
      name: "Dr. Rajesh",
      specialty: "Cardiology",
      email: "doctor.rajesh@example.com",
    },
  });

  const doctor2 = await prisma.doctor.upsert({
    where: { email: "doctor.meera@example.com" },
    update: {},
    create: {
      name: "Dr. Meera",
      specialty: "Dermatology",
      email: "doctor.meera@example.com",
    },
  });

  // Create sample appointments
  await prisma.appointment.createMany({
    data: [
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        appointmentDate: new Date("2027-01-15T10:00:00"),
        status: "scheduled",
        notes: "Regular heart checkup",
      },
      {
        patientId: patient2.id,
        doctorId: doctor2.id,
        appointmentDate: new Date("2027-01-16T11:30:00"),
        status: "scheduled",
        notes: "Skin consultation",
      },
    ],
    skipDuplicates: true,
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((error: unknown) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
