# Dokumentasi Sistem Pembayaran Midtrans

## Overview

Sistem pembayaran terintegrasi dengan Midtrans untuk konsultasi dokter. Flow pembayaran:

1. User memilih dokter dan melihat profil
2. User klik tombol pembayaran
3. Modal pembayaran Midtrans terbuka
4. User melakukan pembayaran
5. Sistem polling status pembayaran
6. Setelah sukses, user dapat mengakses chat

## Files yang Dibuat/Dimodifikasi

### 1. `src/Config/midtransService.ts`

Service untuk integrasi dengan Midtrans API:

- `createPaymentToken()`: Membuat token pembayaran
- `checkPaymentStatus()`: Cek status pembayaran
- `cancelPayment()`: Batalkan pembayaran

### 2. `src/component/PaymentModal.tsx`

Modal pembayaran dengan WebView Midtrans:

- Menampilkan halaman pembayaran Midtrans
- Polling status pembayaran otomatis
- Handle callback dari Midtrans

### 3. `src/Config/supabaseService.ts` (Updated)

Menambahkan payment service:

- `createPayment()`: Simpan data pembayaran
- `updatePaymentStatus()`: Update status pembayaran
- `checkPaymentAccess()`: Cek akses user ke dokter

### 4. `supabase_schema.sql` (Updated)

Menambahkan table `payments`:

```sql
create table if not exists public.payments (
  id uuid default gen_random_uuid() primary key,
  order_id text not null unique,
  user_id uuid references public.users(id) on delete cascade,
  doctor_id text not null,
  amount integer not null,
  status text check (status in ('pending', 'settlement', 'capture', 'deny', 'cancel', 'expire', 'failure')),
  payment_type text,
  transaction_id text,
  transaction_time timestamp with time zone,
  midtrans_response jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

### 5. `src/app/Page/dokter/ProfileDoctor.tsx` (Updated)

Integrasi pembayaran di profil dokter:

- Cek status pembayaran user
- Tombol dinamis (bayar/mulai konsultasi)
- Modal pembayaran
- Navigation ke chat setelah sukses

### 6. `src/app/(chat)/Chatting.tsx` (Updated)

Proteksi akses chat:

- Cek payment access sebelum chat
- UI untuk user yang belum bayar
- Disable input jika tidak ada akses

## Setup Midtrans

### 1. Daftar Akun Midtrans

1. Buka https://midtrans.com
2. Daftar akun merchant
3. Dapatkan Client Key dan Server Key

### 2. Konfigurasi Environment

Edit file `.env`:

```env
# Untuk Testing (Sandbox)
EXPO_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxx
EXPO_PUBLIC_MIDTRANS_SERVER_KEY=SB-Mid-server-xxx
EXPO_PUBLIC_MIDTRANS_PRODUCTION=false

# Untuk Production
EXPO_PUBLIC_MIDTRANS_CLIENT_KEY=Mid-client-xxx
EXPO_PUBLIC_MIDTRANS_SERVER_KEY=Mid-server-xxx
EXPO_PUBLIC_MIDTRANS_PRODUCTION=true
```

### 3. Install Dependencies

```bash
npm install react-native-webview
```

### 4. Deploy Schema Supabase

Jalankan `supabase_schema.sql` di Supabase SQL Editor untuk membuat table payments.

## Flow Pembayaran

### 1. Inisiasi Pembayaran

```typescript
const paymentData: PaymentData = {
  doctorId: "doctor1",
  doctorName: "Dr. Ahmad",
  price: 150000,
  userId: "user123",
  userName: "John Doe",
  userEmail: "john@example.com",
};

// Create payment token
const response = await midtransService.createPaymentToken(paymentData);
```

### 2. Monitoring Status

```typescript
// Polling setiap 3 detik
const status = await midtransService.checkPaymentStatus(orderId);

// Update status di database
await dbService.updatePaymentStatus(orderId, status.transaction_status, status);
```

### 3. Validasi Akses

```typescript
// Cek apakah user sudah bayar untuk dokter tertentu
const payment = await dbService.checkPaymentAccess(userId, doctorId);
const hasAccess = !!payment && payment.status === "settlement";
```

## Status Pembayaran Midtrans

- `pending`: Pembayaran menunggu
- `settlement`: Pembayaran berhasil (kartu kredit)
- `capture`: Pembayaran berhasil (capture manual)
- `deny`: Pembayaran ditolak
- `cancel`: Pembayaran dibatalkan
- `expire`: Pembayaran expired
- `failure`: Pembayaran gagal

## Deep Links (Optional)

Untuk handling callback dari app Midtrans:

- `dokterku://payment/finish`: Pembayaran selesai
- `dokterku://payment/error`: Error pembayaran
- `dokterku://payment/pending`: Pembayaran pending

## Testing

### 1. Sandbox Testing

Gunakan kartu kredit test Midtrans:

- **Visa**: 4811 1111 1111 1114
- **Mastercard**: 5264 2210 3887 4659
- **CVV**: 123
- **Exp**: 12/25

### 2. Test Flow

1. Pilih dokter dengan price > 0
2. Klik tombol pembayaran
3. Masukkan data kartu test
4. Verifikasi status berubah ke 'settlement'
5. Cek akses chat terbuka

## Security Notes

1. **Server Key**: Jangan expose di client, gunakan backend
2. **RLS Policies**: Pastikan user hanya bisa akses payment mereka
3. **Validation**: Selalu validasi payment status dari server
4. **CORS**: Konfigurasi CORS untuk domain Anda

## Troubleshooting

### Error "new row violates row-level security policy"

- Pastikan user authenticated
- Jalankan `ensureUserExists()` sebelum operasi database

### Payment Modal tidak muncul

- Cek konfigurasi Midtrans keys
- Pastikan react-native-webview terinstall

### Status tidak update

- Cek network connection
- Verify Midtrans webhook configuration
- Check polling interval

## Production Checklist

1. ✅ Ganti ke Production Midtrans keys
2. ✅ Set `EXPO_PUBLIC_MIDTRANS_PRODUCTION=true`
3. ✅ Configure webhook URLs di Midtrans dashboard
4. ✅ Test dengan kartu kredit real
5. ✅ Monitor payment logs
6. ✅ Setup error tracking (Sentry, etc.)

---

**Note**: Pastikan untuk mengikuti compliance dan regulasi pembayaran yang berlaku di Indonesia.
