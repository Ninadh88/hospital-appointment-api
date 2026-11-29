
import "dotenv/config";
import prisma from "./lib/prisma.js";


import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients.js";

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors.js";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments.js";

async function main() {
  console.log("\n========== PATIENT TESTS ==========\n");

  // 1. Create patient
  const patient = await createPatient(
    "Test Patient",
    "test.patient@example.com",
    "9999999999",
    new Date("2003-04-12")
  );
  console.log("1. Created patient:", patient);

  // 2. Get patient with appointments
  const fetchedPatient = await getPatient(patient.id);
  console.log("2. Fetched patient:", fetchedPatient);

  // 3. Search patients by name/email
  const searchedPatients = await searchPatients("test");
  console.log("3. Search results:", searchedPatients);

  // 4. Update patient phone
  const updatedPatient = await updatePatientPhone(
    patient.id,
    "8888888888"
  );
  console.log("4. Updated patient:", updatedPatient);

  console.log("\n========== DOCTOR TESTS ==========\n");

  // 5. Create doctor
  const doctor = await createDoctor(
    "Dr. Test",
    "Neurology",
    "doctor.test@example.com"
  );
  console.log("5. Created doctor:", doctor);

  // 6. Get doctor with appointments
  const fetchedDoctor = await getDoctor(doctor.id);
  console.log("6. Fetched doctor:", fetchedDoctor);

  // 7. List doctors by specialty
  const doctors = await listDoctorsBySpecialty("Neurology");
  console.log("7. Doctors by specialty:", doctors);

  console.log("\n========== APPOINTMENT TESTS ==========\n");

  // 8. Book appointment
  const appointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2027-02-15T10:00:00"),
    "Test consultation"
  );
  console.log("8. Booked appointment:", appointment);

  // 9. Get complete appointment details
  const fullAppointment = await getAppointmentFull(appointment.id);
  console.log("9. Full appointment:", fullAppointment);

  // 10. Get upcoming appointments for doctor
  const upcomingAppointments =
    await getDoctorUpcomingAppointments(doctor.id);
  console.log("10. Upcoming appointments:", upcomingAppointments);

  // 11. Update appointment status
  const updatedAppointment = await setAppointmentStatus(
    appointment.id,
    "completed"
  );
  console.log("11. Updated appointment:", updatedAppointment);

  // 12. Cancel all scheduled appointments for patient
  const cancellationResult =
    await cancelAllPatientAppointments(patient.id);
  console.log("12. Cancelled appointments count:", cancellationResult);

  // 13. Delete appointment
  const deletedAppointment = await deleteAppointment(appointment.id);
  console.log("13. Deleted appointment:", deletedAppointment);

  console.log("\n========== DELETE TESTS ==========\n");

  // 14. Delete doctor
  const deletedDoctor = await deleteDoctor(doctor.id);
  console.log("14. Deleted doctor:", deletedDoctor);

  // 15. Delete patient
  const deletedPatient = await deletePatient(patient.id);
  console.log("15. Deleted patient:", deletedPatient);

  console.log("\n========== ALL TESTS COMPLETED ==========\n");
}

main()
  .catch((error: unknown) => {
    console.error("Test failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
