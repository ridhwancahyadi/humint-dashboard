export const HUMINT_SCHEMA = {
  "enums_global": {
    "organization_level": [
      "SPONTAN",
      "TERORGANISIR",
      "TERSTRUKTUR"
    ],
    "impact_scope": [
      "LOKAL",
      "REGIONAL",
      "NASIONAL",
      "INTERNASIONAL"
    ],
    "tingkat_kepercayaan": [
      "A1 (Akurat/Dapat Dihargai)",
      "B2 (Biasanya Akurat)",
      "C3 (Cukup Akurat)",
      "F6 (Tidak Dapat Dinilai)"
    ]
  },
  "kategori_dan_sub_kategori": {
    "IDEOLOGI": {
      "Propaganda & Narasi Separatis": {
        "deskripsi": "Aksi penyebaran ideologi, pamflet, selebaran, orasi, atau coretan yang berisi penolakan terhadap NKRI.",
        "fields": [
          {
            "name": "bentuk_media",
            "label": "Bentuk Media Propaganda",
            "type": "enum(Spanduk/Baliho, Selebaran/Kertas, Orasi Langsung, Coretan Dinding/Jalan)",
            "required": true
          },
          {
            "name": "inti_pesan",
            "label": "Garis Besar Pesan yang Disampaikan",
            "type": "text",
            "required": true
          },
          {
            "name": "target_audiens",
            "label": "Target Audiens (Siapa yang Dituju)",
            "type": "string",
            "required": false
          }
        ]
      },
      "Pengibaran Bendera / Simbol Terlarang": {
        "deskripsi": "Aktivitas pengibaran bendera Bintang Kejora atau simbol TPNPB/KNPB lainnya di area publik maupun hutan.",
        "fields": [
          {
            "name": "jenis_simbol",
            "label": "Jenis Simbol (Bintang Kejora/Pakaian Militer KSTP/dll)",
            "type": "string",
            "required": true
          },
          {
            "name": "titik_pemasangan",
            "label": "Lokasi Pemasangan Spesifik (Mis. Tiang Telkom, Gunung)",
            "type": "string",
            "required": true
          }
        ]
      },
      "Propaganda di Ruang Siber / Sosmed": {
        "deskripsi": "Penggunaan akun media sosial (TikTok, Facebook, WA) untuk menyebarkan berita bohong atau hasutan.",
        "fields": [
          {
            "name": "platform_sosmed",
            "label": "Platform Media Sosial",
            "type": "enum(TikTok, Facebook, WhatsApp, Telegram, X/Twitter, Instagram)",
            "required": true
          },
          {
            "name": "nama_akun",
            "label": "Nama/Username Akun Pelaku",
            "type": "string",
            "required": true
          },
          {
            "name": "tautan_konten",
            "label": "Link Konten (opsional)",
            "type": "url",
            "required": false
          }
        ]
      }
    },
    "POLITIK": {
      "Rapat Klandestin / Konsolidasi": {
        "deskripsi": "Pertemuan tertutup yang dilakukan oleh simpatisan, KNPB, atau KSTP untuk merencanakan aksi.",
        "fields": [
          {
            "name": "estimasi_peserta",
            "label": "Kira-kira Jumlah Orang yang Hadir",
            "type": "number",
            "required": true
          },
          {
            "name": "agenda_rapat",
            "label": "Topik Bocoran yang Dibahas",
            "type": "text",
            "required": true
          },
          {
            "name": "aktor_penggerak",
            "label": "Tokoh Sentral yang Mengarahkan (jika ada)",
            "type": "string",
            "required": false
          }
        ]
      },
      "Mobilisasi Massa / Aksi Unjuk Rasa": {
        "deskripsi": "Pengumpulan massa untuk demonstrasi di ruang publik, sering ditunggangi pihak ketiga.",
        "fields": [
          {
            "name": "isu_tuntutan",
            "label": "Tuntutan Utama Pendemo",
            "type": "string",
            "required": true
          },
          {
            "name": "koordinator_lapangan",
            "label": "Nama Korlap / Penanggung Jawab",
            "type": "string",
            "required": false
          },
          {
            "name": "jumlah_massa",
            "label": "Estimasi Kekuatan Massa",
            "type": "enum(< 50 orang, 50 - 100 orang, 100 - 500 orang, > 500 orang)",
            "required": true
          }
        ]
      },
      "Penolakan Program Strategis Nasional (PSN/DOB)": {
        "deskripsi": "Aksi terorganisir, diskusi, atau pernyataan sikap menolak program pemerintah (Mis. Pemekaran, Transmigrasi, Cetak Sawah).",
        "fields": [
          {
            "name": "program_yang_ditolak",
            "label": "Program Pemerintah yang Menjadi Sasaran Penolakan",
            "type": "string",
            "required": true
          },
          {
            "name": "metode_penolakan",
            "label": "Cara Penolakan (Siaran Pers/Tanda Tangan/Spanduk)",
            "type": "string",
            "required": true
          }
        ]
      }
    },
    "EKONOMI": {
      "Pemalakan & Ekstraksi Ilegal": {
        "deskripsi": "Pemalakan dana desa, dana proyek, perampasan harta warga pendatang, atau penambangan emas ilegal oleh KSTP.",
        "fields": [
          {
            "name": "sasaran_pemalakan",
            "label": "Siapa yang Dipalak (Supir/Tukang Bangunan/Kepala Desa)",
            "type": "string",
            "required": true
          },
          {
            "name": "nilai_kerugian",
            "label": "Nominal Uang / Barang yang Dirampas",
            "type": "string",
            "required": true
          },
          {
            "name": "penggunaan_senjata",
            "label": "Apakah Menggunakan Senjata Api Saat Memalak?",
            "type": "boolean",
            "required": true
          }
        ]
      },
      "Sabotase Infrastruktur (Listrik/Tower)": {
        "deskripsi": "Pengrusakan fisik fasilitas ekonomi seperti Tower BTS, Tiang Listrik, atau jembatan.",
        "fields": [
          {
            "name": "objek_sabotase",
            "label": "Fasilitas yang Dirusak",
            "type": "enum(Tower BTS, Tiang Listrik PLN, Jembatan Trans, Alat Berat Proyek)",
            "required": true
          },
          {
            "name": "tingkat_kerusakan",
            "label": "Kondisi Setelah Dirusak",
            "type": "enum(Masih Bisa Beroperasi, Rusak Ringan, Rusak Berat / Mati Total)",
            "required": true
          }
        ]
      },
      "Pemblokiran Jalur Logistik": {
        "deskripsi": "Menutup jalan darat atau mengganggu jalur penerbangan masuk logistik.",
        "fields": [
          {
            "name": "jalur_terdampak",
            "label": "Jalan/Rute Penerbangan yang Terpotong",
            "type": "string",
            "required": true
          },
          {
            "name": "jenis_logistik",
            "label": "Pasokan Apa yang Terhambat (Bama/BBM)",
            "type": "string",
            "required": false
          }
        ]
      }
    },
    "SOSIAL": {
      "Konflik Komunal / Perang Suku": {
        "deskripsi": "Bentrok fisik antar kelompok masyarakat, baik karena masalah adat, denda babi, atau sentimen Pilkada.",
        "fields": [
          {
            "name": "kubu_bertikai",
            "label": "Kelompok/Suku yang Saling Serang",
            "type": "string",
            "required": true
          },
          {
            "name": "pemicu_konflik",
            "label": "Masalah Awal Pemicu Bentrok",
            "type": "text",
            "required": true
          },
          {
            "name": "jumlah_korban_tewas",
            "label": "Jumlah Korban Jiwa (dari kedua pihak)",
            "type": "number",
            "required": true
          }
        ]
      },
      "Eskalasi Sentimen Terhadap Pendatang": {
        "deskripsi": "Teror, penikaman, atau pengusiran yang secara spesifik menargetkan masyarakat Non-OAP (Tukang Ojek, Pedagang Kios).",
        "fields": [
          {
            "name": "profesi_korban",
            "label": "Pekerjaan Korban Pendatang",
            "type": "string",
            "required": true
          },
          {
            "name": "alat_serangan",
            "label": "Senjata yang Digunakan Pelaku",
            "type": "enum(Parang/Kapak, Panah, Senjata Api Rakitan)",
            "required": true
          }
        ]
      }
    },
    "BUDAYA": {
      "Penyalahgunaan Acara Adat (Bakar Batu)": {
        "deskripsi": "Acara syukuran/duka adat yang ditunggangi untuk deklarasi dukungan KSTP atau penggalangan dana perjuangan.",
        "fields": [
          {
            "name": "nama_acara",
            "label": "Nama / Tujuan Asli Acara Adat",
            "type": "string",
            "required": true
          },
          {
            "name": "tokoh_kstp_hadir",
            "label": "Kehadiran Tokoh TPNPB/KNPB (jika ketahuan)",
            "type": "string",
            "required": false
          }
        ]
      }
    },
    "HANKAM": {
      "Kontak Tembak (KSTP vs Apkam)": {
        "deskripsi": "Pasukan KSTP terlibat baku tembak langsung dengan aparat keamanan di medan operasi.",
        "fields": [
          {
            "name": "estimasi_kstp",
            "label": "Kekuatan Pasukan KSTP (Jumlah Orang)",
            "type": "number",
            "required": true
          },
          {
            "name": "estimasi_senjata",
            "label": "Jumlah Senjata Laras Panjang yang Terpantau C visual / Drone",
            "type": "number",
            "required": true
          },
          {
            "name": "jalur_pelarian",
            "label": "Arah Mundur/Pelarian KSTP Pasca Kontak",
            "type": "string",
            "required": false
          }
        ]
      },
      "Penyerangan / Gangguan Pos TNI-Polri": {
        "deskripsi": "KSTP menembak, melempar granat, atau memanah bangunan Pos Apkam.",
        "fields": [
          {
            "name": "nama_pos",
            "label": "Pos Satgas yang Diserang",
            "type": "string",
            "required": true
          },
          {
            "name": "arah_tembakan",
            "label": "Arah Datangnya Serangan (Dari Bukit Sisi Utara / Hutan dll)",
            "type": "string",
            "required": true
          },
          {
            "name": "kerugian_materiil_pos",
            "label": "Kerusakan Fisik Pos (Opsional)",
            "type": "string",
            "required": false
          }
        ]
      },
      "Gangguan Penerbangan (Tembak Pesawat/Heli)": {
        "deskripsi": "KSTP melepaskan tembakan ke arah helikopter evakuasi, logistik, maupun pesawat komersil (Smart Air, Susi Air).",
        "fields": [
          {
            "name": "maskapai_helikopter",
            "label": "Nama Maskapai / Noreg Pesawat/Heli",
            "type": "string",
            "required": true
          },
          {
            "name": "titik_penembakan",
            "label": "Lokasi Kejadian (Saat Landing / Tepi Runway / Saat Hover Lanjut)",
            "type": "string",
            "required": true
          },
          {
            "name": "lubang_peluru",
            "label": "Jumlah Jejak Tembakan pada Badan Pesawat",
            "type": "number",
            "required": true
          }
        ]
      },
      "Pembunuhan & Penganiayaan Bersenjata": {
        "deskripsi": "Aksi teror pembunuhan berencana, penikaman, atau penembakan sporadis terhadap warga sipil yang tidak berdaya.",
        "fields": [
          {
            "name": "identitas_korban",
            "label": "Inisial / Identitas Korban (Usia, Asal Daerah)",
            "type": "string",
            "required": true
          },
          {
            "name": "luka_fatal",
            "label": "Posisi Luka Utama Korban",
            "type": "string",
            "required": true
          },
          {
            "name": "kronologi_singkat",
            "label": "Bagaimana Pelaku Mendekati Korban",
            "type": "text",
            "required": true
          }
        ]
      }
    }
  }
};