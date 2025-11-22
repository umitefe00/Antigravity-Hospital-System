# Veritabanını temizle (tekrar çalıştırırsan üst üste binmesin)
Doctor.destroy_all
Appointment.destroy_all

Doctor.create!([
  { name: "Dr. Ahmet Yılmaz", branch: "Kardiyoloji", is_available: true, color: "#e74c3c" },
  { name: "Dr. Elif Demir", branch: "Dahiliye", is_available: true, color: "#3498db" },
  { name: "Dr. Can Vural", branch: "Göz", is_available: false, color: "#95a5a6" },
  { name: "Dr. Ayşe Kaya", branch: "Nöroloji", is_available: true, color: "#9b59b6" },
  { name: "Dr. Mehmet Öz", branch: "Cerrah", is_available: true, color: "#f1c40f" },
  { name: "Dr. Zeynep Su", branch: "Çocuk", is_available: true, color: "#2ecc71" }
])

puts "Veritabanına doktorlar eklendi!"