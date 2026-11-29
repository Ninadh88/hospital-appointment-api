
import prisma from "./lib/prisma.js";

// 1. Book an appointment
export async function bookAppointment(
  patientId: number,
  doctorId: number,
  appointmentDate: Date,
  notes?: string
) {
  return prisma.appointment.create({
    data: {
      appointmentDate,
      ...(notes !== undefined && { notes }),
      patient: {
        connect: { id: patientId },
      },
      doctor: {
        connect: { id: doctorId },
      },
    },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

// 2. Get complete appointment details
export async function getAppointmentFull(id: number) {
  return prisma.appointment.findUnique({
    where: { id },
    include: {
      patient: true,
      doctor: true,
    },
  });
}

// 3. Get upcoming appointments for a doctor
export async function getDoctorUpcomingAppointments(
  doctorId: number
) {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: {
        gte: new Date(),
      },
      status: "scheduled",
    },
    include: {
      patient: true,
    },
    orderBy: {
      appointmentDate: "asc",
    },
  });
}

// 4. Update appointment status
export async function setAppointmentStatus(
  id: number,
  status: string
) {
  return prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

// 5. Cancel all appointments for a patient
export async function cancelAllPatientAppointments(
  patientId: number
) {
  return prisma.appointment.updateMany({
    where: {
      patientId,
      status: "scheduled",
    },
    data: {
      status: "cancelled",
    },
  });
}

// 6. Delete an appointment
export async function deleteAppointment(id: number) {
  return prisma.appointment.delete({
    where: { id },
  });
}
