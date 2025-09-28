# Panduan Migrasi dari Firebase ke Supabase

## 🚀 Langkah-langkah Migrasi

### 1. Setup Supabase Project

1. Buat akun di [Supabase](https://supabase.com)
2. Buat project baru
3. Salin URL dan anon key dari project settings

### 2. Update Konfigurasi

1. Buka file `src/Config/supabaseConfig.ts`
2. Ganti `YOUR_SUPABASE_URL` dengan URL project Supabase Anda
3. Ganti `YOUR_SUPABASE_ANON_KEY` dengan anon key Supabase Anda

```typescript
const supabaseUrl = "https://your-project.supabase.co";
const supabaseAnonKey = "your-anon-key-here";
```

### 3. Setup Database Schema

1. Buka Supabase Dashboard → SQL Editor
2. Copy dan jalankan script dari file `supabase_schema.sql`
3. Script ini akan membuat:
   - Tabel `users`, `doctors`, `messages`, `chat_messages`
   - Row Level Security policies
   - Indexes untuk performance
   - Triggers untuk auto-update timestamps

### 4. Migrasi Data Existing (Opsional)

Jika Anda punya data di Firebase yang ingin dipindahkan:

#### Export dari Firebase:

1. Buka Firebase Console → Realtime Database
2. Export data dalam format JSON
3. Simpan file JSON

#### Import ke Supabase:

Gunakan script atau tools seperti:

- Supabase CLI
- Custom migration script
- Manual insert via SQL

### 5. Update Code yang Sudah Diubah

File-file yang sudah diupdate untuk Supabase:

- ✅ `src/Config/supabaseConfig.ts` - Konfigurasi client
- ✅ `src/Config/supabaseService.ts` - Service functions
- ✅ `src/app/(auth)/Login.tsx` - Authentication
- ✅ `src/app/(auth)/SignUp.tsx` - User registration
- ✅ `src/app/(tabs)/message.tsx` - Real-time messaging

### 6. File yang Masih Perlu Diupdate

Cari dan update file-file ini yang masih menggunakan Firebase:

```bash
# Cari semua file yang masih import Firebase
grep -r "firebase" src/ --include="*.tsx" --include="*.ts"
```

File yang kemungkinan perlu diupdate:

- `src/app/(tabs)/home.tsx`
- `src/app/Page/Profile/EditAkun.tsx`
- `src/app/Page/Profile/UserProfile.tsx`
- File lain yang menggunakan `auth` atau `Fire` dari firebaseConfig

### 7. Testing

1. Test authentication (login/signup)
2. Test data fetching
3. Test real-time updates
4. Test push notifications

## 🔄 Perbedaan Utama Firebase vs Supabase

| Fitur     | Firebase                  | Supabase              |
| --------- | ------------------------- | --------------------- |
| Database  | Realtime Database (NoSQL) | PostgreSQL (SQL)      |
| Auth      | Firebase Auth             | Supabase Auth         |
| Real-time | Firebase Realtime         | PostgreSQL + Realtime |
| Storage   | Firebase Storage          | Supabase Storage      |

## 📊 Mapping Data Structure

### Firebase Structure:

```
users/
  {uid}/
    fullname: "..."
    email: "..."
    profession: "..."

messages/
  {userId}/
    {messageId}/
      uidPartner: "..."
      lastContenChat: "..."
```

### Supabase Structure:

```sql
users (
  id uuid,
  uid text,
  fullname text,
  email text,
  profession text
)

messages (
  id uuid,
  user_id uuid,
  doctor_id uuid,
  last_content_chat text
)
```

## 🛠 Troubleshooting

### Error: "Cannot find name 'auth'"

- Pastikan Anda sudah mengimport dari `supabaseService` bukan `firebaseConfig`

### Error: RLS Policy

- Pastikan Row Level Security policies sudah dibuat dengan benar
- Cek apakah user sudah authenticated

### Real-time tidak bekerja

- Pastikan channel subscription sudah benar
- Cek Supabase Realtime settings di dashboard

## 📱 Push Notifications

Untuk push notifications, tetap gunakan:

- `expo-notifications`
- Simpan token di tabel `users.token`

## 🔒 Security

- Supabase menggunakan Row Level Security (RLS)
- Pastikan policies sudah benar
- Gunakan environment variables untuk sensitive data
