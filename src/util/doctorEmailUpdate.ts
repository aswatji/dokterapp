// Script untuk menambahkan email field ke existing doctors
// Jalankan ini di console atau buat halaman admin untuk menambahkan email ke dokter yang sudah ada

import { dbService } from "../Config/supabaseService";

export const addEmailToExistingDoctors = async () => {
  try {
    console.log("Getting all existing doctors...");
    const doctors = await dbService.getDoctors();

    if (!doctors || doctors.length === 0) {
      console.log("No doctors found");
      return;
    }

    console.log(`Found ${doctors.length} doctors`);

    for (const doctor of doctors) {
      if (!doctor.email) {
        // Generate email based on name or use a default pattern
        const email = generateEmailForDoctor(doctor);

        try {
          await dbService.updateDoctor(doctor.uid, { email });
          console.log(`Updated doctor ${doctor.fullname} with email: ${email}`);
        } catch (error) {
          console.error(`Failed to update doctor ${doctor.fullname}:`, error);
        }
      } else {
        console.log(
          `Doctor ${doctor.fullname} already has email: ${doctor.email}`
        );
      }
    }

    console.log("Finished updating doctor emails");
  } catch (error) {
    console.error("Error updating doctor emails:", error);
  }
};

const generateEmailForDoctor = (doctor: any): string => {
  // Generate email based on doctor name and specialization
  const name = doctor.fullname || "doctor";
  const category = doctor.category || "general";

  // Clean and format name
  const cleanName = name
    .toLowerCase()
    .replace(/\s+/g, ".")
    .replace(/[^a-z0-9.]/g, "");

  const cleanCategory = category.toLowerCase().replace(/\s+/g, "");

  return `${cleanName}.${cleanCategory}@dokterku.com`;
};

// Contoh data dokter dummy untuk testing
export const createSampleDoctors = async () => {
  const sampleDoctors = [
    {
      uid: "doc-001",
      fullname: "Dr. Ahmad Pratama",
      email: "ahmad.pratama@dokterku.com",
      profession: "Dokter Umum",
      category: "Umum",
      hospital: "RS Harapan Bunda",
      photo: null,
      rate: 4.8,
      price: 75000,
    },
    {
      uid: "doc-002",
      fullname: "Dr. Sari Indrawati",
      email: "sari.indrawati@dokterku.com",
      profession: "Dokter Anak",
      category: "Anak",
      hospital: "RS Bunda Mulia",
      photo: null,
      rate: 4.9,
      price: 100000,
    },
    {
      uid: "doc-003",
      fullname: "Dr. Budi Santoso",
      email: "budi.santoso@dokterku.com",
      profession: "Dokter Jantung",
      category: "Jantung",
      hospital: "RS Jantung Jakarta",
      photo: null,
      rate: 4.7,
      price: 150000,
    },
  ];

  try {
    for (const doctor of sampleDoctors) {
      try {
        await dbService.createDoctor(doctor);
        console.log(`Created sample doctor: ${doctor.fullname}`);
      } catch (error) {
        console.log(`Doctor ${doctor.fullname} might already exist:`, error);
      }
    }
    console.log("Finished creating sample doctors");
  } catch (error) {
    console.error("Error creating sample doctors:", error);
  }
};
