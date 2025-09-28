// src/component/Molekul/Message/Message.tsx
import { colors } from "@/src/util";
import { showMessage } from "react-native-flash-message";

type MessageType = "success" | "error" | "info" | "default";

interface ShowAppMessageProps {
  message: string;
  type?: MessageType;
}

export function showSuccess(message: string) {
  showMessage({
    message,
    type: "success",
    backgroundColor: colors.primary,
    color: colors.white,
    style: { alignItems: "center" },
    titleStyle: { textAlign: "center" },
  });
}
export function PesanError(message: string) {
  showMessage({
    message,
    type: "default",
    backgroundColor: colors.error,
    color: colors.white,
    style: { alignItems: "center" },
    titleStyle: { textAlign: "center" },
  });
}

export function showError(error: any) {
  let errorMsg = "Terjadi kesalahan.";
  if (error?.code === "auth/email-already-in-use") {
    errorMsg = "Email sudah digunakan. Silakan gunakan email lain.";
  } else if (error?.code === "auth/invalid-email") {
    errorMsg = "Format email tidak valid.";
  } else if (error?.code === "auth/weak-password") {
    errorMsg = "Password terlalu lemah. Gunakan minimal 6 karakter.";
  } else if (error?.code === "auth/user-not-found") {
    errorMsg = "Pengguna tidak ditemukan. Silakan periksa email Anda.";
  } else if (error?.code === "auth/wrong-password") {
    errorMsg = "Password salah. Silakan coba lagi.";
  } else if (error?.code === "auth/user-disabled") {
    errorMsg = "Akun Anda telah dinonaktifkan.";
  } else if (error?.code === "auth/too-many-requests") {
    errorMsg = "Terlalu banyak percobaan. Silakan coba lagi nanti.";
  } else if (error?.code === "auth/network-request-failed") {
    errorMsg = "Koneksi jaringan gagal. Periksa koneksi internet Anda.";
  } else if (error?.code === "auth/operation-not-allowed") {
    errorMsg = "Operasi tidak diizinkan. Hubungi admin.";
  } else if (error?.code === "auth/email-already-exists") {
    errorMsg = "Email sudah terdaftar.";
  } else if (error?.code === "auth/invalid-credential") {
    errorMsg = "Kredensial tidak valid.";
  } else if (typeof error === "string") {
    errorMsg = error;
  }
  showMessage({
    message: errorMsg,
    type: "default",
    backgroundColor: colors.error,
    color: colors.white,
    style: { alignItems: "center" },
    titleStyle: { textAlign: "center" },
  });
}
