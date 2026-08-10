export default function PrivacyId() {
  return (
    <>
      <div className="last-updated">
        🕒 <strong>Terakhir Diperbarui:</strong> 7 Agustus 2026
      </div>

      <p className="privacy-intro">
        Kebijakan Privasi ini menjelaskan bagaimana pengembang <strong>Naendi</strong>{" "}
        (&quot;Naendi&quot;, &quot;kami&quot;, atau &quot;kita&quot;) mengumpulkan,
        menggunakan, menyimpan, dan melindungi informasi ketika Anda menggunakan aplikasi
        Naendi (&quot;Aplikasi&quot;).
      </p>
      <p className="privacy-consent">
        Dengan menggunakan Naendi, Anda menyetujui praktik yang dijelaskan dalam Kebijakan
        Privasi ini.
      </p>

      <div className="privacy-block animate-on-scroll" id="section-1">
        <h2>
          <span className="sec-num" aria-hidden="true">
            1
          </span>{" "}
          Informasi yang Kami Kumpulkan
        </h2>
        <p>
          Naendi dirancang untuk dapat digunakan tanpa mengharuskan pengguna membuat akun
          atau memberikan informasi pribadi.
        </p>

        <h3>1.1 Informasi Lokasi</h3>
        <p>
          Naendi dapat meminta akses ke lokasi perangkat Anda (GPS) untuk menyediakan fitur
          berbasis lokasi.
        </p>
        <p>Lokasi Anda terutama digunakan untuk:</p>
        <ul>
          <li>Menampilkan tempat yang berada di sekitar Anda.</li>
          <li>Menentukan jarak Anda dari suatu tempat.</li>
          <li>
            Memverifikasi bahwa Anda berada dalam jarak sekitar{" "}
            <strong>250 meter</strong> dari suatu tempat sebelum Anda dapat mengirimkan
            laporan mengenai tempat tersebut.
          </li>
        </ul>
        <p>
          Naendi <strong>tidak memerlukan lokasi Anda</strong> untuk membuat akun atau
          mengidentifikasi Anda secara pribadi.
        </p>
        <p>
          Ketika Anda menggunakan fitur navigasi, Naendi akan membuka fitur navigasi
          melalui <strong>Apple Maps</strong>. Naendi tidak menyediakan atau mengoperasikan
          layanan navigasi tersebut.
        </p>
        <p>
          Naendi tidak secara sengaja menyimpan riwayat lokasi GPS Anda secara
          terus-menerus.
        </p>

        <h3>1.2 Pengidentifikasi Perangkat</h3>
        <p>
          Ketika Anda mengirimkan laporan mengenai suatu tempat, Naendi menggunakan
          pengidentifikasi perangkat untuk menentukan apakah perangkat tersebut sebelumnya
          telah melaporkan tempat yang sama.
        </p>
        <p>Pengidentifikasi perangkat tersebut:</p>
        <ul>
          <li>
            Disimpan di <strong>iCloud</strong> bersama dengan tempat yang dilaporkan.
          </li>
          <li>Digunakan untuk membantu mencegah laporan ganda dari perangkat yang sama.</li>
          <li>Tidak digunakan untuk membuat akun pengguna.</li>
          <li>Tidak digunakan oleh Naendi untuk mengidentifikasi Anda secara pribadi.</li>
          <li>
            Disimpan tanpa batas waktu, kecuali data terkait dihapus atau praktik
            pengelolaan data layanan berubah.
          </li>
        </ul>
        <p>
          Naendi tidak secara sengaja mengumpulkan nama, alamat email, nomor telepon,
          alamat rumah, atau informasi pribadi lainnya melalui Aplikasi.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-2">
        <h2>
          <span className="sec-num" aria-hidden="true">
            2
          </span>{" "}
          Bagaimana Kami Menggunakan Informasi
        </h2>
        <p>
          Informasi yang dikumpulkan atau diproses oleh Naendi hanya digunakan untuk
          menyediakan dan menjaga fungsi Aplikasi.
        </p>
        <p>Secara khusus, informasi dapat digunakan untuk:</p>
        <ul>
          <li>Menyediakan rekomendasi dan fitur pencarian tempat di sekitar pengguna.</li>
          <li>Menghitung jarak pengguna dari suatu tempat.</li>
          <li>Memverifikasi kelayakan pengguna untuk mengirimkan laporan.</li>
          <li>Mencegah laporan ganda.</li>
          <li>Memelihara jumlah laporan pada suatu tempat.</li>
          <li>Menyinkronkan informasi laporan tempat antarperangkat melalui iCloud.</li>
          <li>
            Mendeteksi dan menyampaikan informasi mengenai kesalahan ketika suatu operasi
            tidak dapat diselesaikan.
          </li>
        </ul>
        <div className="policy-note">
          <p>
            Naendi tidak menjual informasi Anda dan tidak menggunakannya untuk iklan yang
            ditargetkan.
          </p>
        </div>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-3">
        <h2>
          <span className="sec-num" aria-hidden="true">
            3
          </span>{" "}
          Pelaporan Tempat
        </h2>
        <p>Naendi memungkinkan pengguna untuk melaporkan informasi mengenai suatu tempat.</p>
        <p>
          Sebelum laporan dapat dikirimkan, Naendi akan memeriksa apakah perangkat pengguna
          berada dalam jarak sekitar <strong>250 meter</strong> dari tempat yang
          bersangkutan.
        </p>
        <p>
          Jika pengguna berada dalam jarak yang ditentukan, Naendi akan memeriksa apakah
          perangkat tersebut sebelumnya telah melaporkan tempat tersebut.
        </p>
        <p>
          Jika perangkat belum pernah melaporkan tempat tersebut, Naendi akan mengirimkan
          laporan dan menambah jumlah laporan yang terkait melalui iCloud.
        </p>
        <p>
          Jika proses tersebut gagal, misalnya karena masalah jaringan, iCloud, atau
          masalah teknis lainnya, Naendi akan menampilkan peringatan yang menjelaskan bahwa
          laporan tidak dapat diselesaikan.
        </p>
        <p>
          Pengidentifikasi perangkat yang terkait dengan laporan disimpan bersama dengan
          tempat yang dilaporkan untuk membantu mencegah laporan berulang dari perangkat
          yang sama.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-4">
        <h2>
          <span className="sec-num" aria-hidden="true">
            4
          </span>{" "}
          iCloud dan Penyimpanan Data Lokal
        </h2>
        <p>
          Naendi menggunakan <strong>Apple iCloud</strong> untuk menyimpan dan
          menyinkronkan data aplikasi tertentu, termasuk informasi yang berkaitan dengan
          laporan tempat.
        </p>
        <p>
          Data yang relevan selanjutnya dapat diunduh ke perangkat pengguna dan disimpan
          secara lokal menggunakan framework <strong>SwiftData</strong> milik Apple.
        </p>
        <p>
          Penyimpanan lokal digunakan agar Naendi dapat mengakses dan menggunakan data
          aplikasi yang diperlukan pada perangkat.
        </p>
        <p>
          Naendi tidak menggunakan SwiftData sebagai layanan terpisah untuk mengumpulkan
          informasi pribadi. SwiftData merupakan teknologi penyimpanan data lokal yang
          digunakan oleh Aplikasi.
        </p>
        <p>
          Untuk informasi mengenai bagaimana Apple menangani data melalui iCloud dan
          layanan terkait, pengguna dapat merujuk pada kebijakan privasi Apple yang
          berlaku.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-5">
        <h2>
          <span className="sec-num" aria-hidden="true">
            5
          </span>{" "}
          Apple Maps
        </h2>
        <p>
          Ketika Anda memilih untuk mendapatkan navigasi menuju suatu tempat, Naendi dapat
          membuka <strong>Apple Maps</strong> untuk memberikan petunjuk arah.
        </p>
        <p>Naendi tidak mengoperasikan layanan peta atau navigasi tersebut.</p>
        <p>
          Setelah navigasi dialihkan ke Apple Maps, penggunaan informasi lokasi dan layanan
          navigasi akan tunduk pada ketentuan dan kebijakan privasi Apple yang berlaku.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-6">
        <h2>
          <span className="sec-num" aria-hidden="true">
            6
          </span>{" "}
          Informasi yang Tidak Kami Kumpulkan
        </h2>
        <p>
          Naendi tidak mengharuskan pengguna membuat akun dan tidak secara sengaja
          mengumpulkan informasi pribadi seperti:
        </p>
        <ul>
          <li>Nama</li>
          <li>Alamat email</li>
          <li>Nomor telepon</li>
          <li>Kata sandi</li>
          <li>Alamat rumah</li>
          <li>Tanggal lahir</li>
          <li>Informasi profil</li>
          <li>Informasi pembayaran</li>
        </ul>
        <p>
          Aplikasi dapat memproses informasi teknis, seperti pengidentifikasi perangkat,
          untuk fungsi tertentu seperti mencegah laporan ganda.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-7">
        <h2>
          <span className="sec-num" aria-hidden="true">
            7
          </span>{" "}
          Pembagian Data
        </h2>
        <p>Naendi tidak menjual, menyewakan, atau memperdagangkan informasi pengguna.</p>
        <p>
          Naendi dapat menggunakan layanan <strong>Apple iCloud</strong> dan{" "}
          <strong>Apple Maps</strong> untuk menyediakan fungsi tertentu dalam Aplikasi.
          Informasi yang ditangani oleh layanan tersebut dapat tunduk pada kebijakan
          privasi dan ketentuan masing-masing Apple.
        </p>
        <p>
          Naendi tidak secara sengaja membagikan pengidentifikasi perangkat yang terkait
          dengan laporan kepada pengiklan atau broker data.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-8">
        <h2>
          <span className="sec-num" aria-hidden="true">
            8
          </span>{" "}
          Keamanan Data
        </h2>
        <p>
          Kami mengambil langkah-langkah yang wajar untuk melindungi informasi yang
          digunakan oleh Naendi dan membatasi penggunaannya sesuai dengan tujuan yang
          dijelaskan dalam Kebijakan Privasi ini.
        </p>
        <p>
          Namun, tidak ada metode penyimpanan atau transmisi elektronik yang dapat dijamin
          sepenuhnya aman.
        </p>
        <p>
          Karena Naendi menggunakan infrastruktur iCloud milik Apple untuk data tertentu,
          keamanan data yang dikirimkan ke atau disimpan melalui iCloud juga tunduk pada
          langkah-langkah keamanan yang diterapkan oleh Apple.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-9">
        <h2>
          <span className="sec-num" aria-hidden="true">
            9
          </span>{" "}
          Penyimpanan Data
        </h2>
        <p>
          Informasi mengenai laporan tempat dan pengidentifikasi perangkat yang terkait
          dengan suatu laporan dapat disimpan tanpa batas waktu untuk menjaga integritas
          laporan dan mencegah laporan ganda.
        </p>
        <p>
          Informasi lokasi yang digunakan Naendi untuk fitur tempat terdekat dan verifikasi
          jarak tidak secara sengaja disimpan sebagai riwayat lokasi secara terus-menerus.
        </p>
        <p>
          Data aplikasi lokal dapat tetap berada di perangkat Anda sampai data tersebut
          dihapus oleh Aplikasi, ditimpa, atau Anda menghapus Aplikasi atau data terkait.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-10">
        <h2>
          <span className="sec-num" aria-hidden="true">
            10
          </span>{" "}
          Privasi Anak
        </h2>
        <p>
          Naendi ditujukan untuk pengguna berusia <strong>10 tahun ke atas</strong>.
        </p>
        <p>
          Naendi tidak secara sengaja meminta atau mengumpulkan informasi pribadi dari
          anak-anak.
        </p>
        <p>
          Aplikasi dapat menampilkan informasi mengenai berbagai jenis tempat, termasuk
          restoran, kafe, bar, dan tempat lainnya. Ditampilkannya informasi mengenai suatu
          tempat tidak berarti bahwa produk atau layanan tempat tersebut tersedia untuk
          pengguna dari segala usia. Pengguna bertanggung jawab untuk mematuhi batasan usia
          dan hukum yang berlaku.
        </p>
        <p>
          Jika Anda yakin bahwa seorang anak telah memberikan informasi pribadi kepada
          Naendi, silakan hubungi kami melalui informasi kontak yang tersedia di bawah.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-11">
        <h2>
          <span className="sec-num" aria-hidden="true">
            11
          </span>{" "}
          Pilihan Privasi Anda
        </h2>
        <p>
          Anda dapat memilih untuk tidak memberikan izin akses lokasi kepada Naendi. Namun,
          fitur tertentu yang bergantung pada lokasi, termasuk fitur pencarian tempat
          terdekat dan pelaporan tempat, mungkin tidak berfungsi dengan baik tanpa akses
          lokasi.
        </p>
        <p>
          Anda juga dapat berhenti menggunakan Naendi atau menghapus Aplikasi dari
          perangkat Anda kapan saja.
        </p>
        <p>
          Jika Anda memiliki pertanyaan mengenai informasi yang terkait dengan perangkat
          atau laporan Anda, Anda dapat menghubungi kami melalui alamat email yang
          tercantum di bawah.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-12">
        <h2>
          <span className="sec-num" aria-hidden="true">
            12
          </span>{" "}
          Perubahan pada Kebijakan Privasi
        </h2>
        <p>
          Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk
          mencerminkan perubahan pada Naendi, fitur-fiturnya, atau persyaratan yang
          berlaku.
        </p>
        <p>
          Jika kami melakukan perubahan, kami akan memperbarui tanggal{" "}
          <strong>&quot;Terakhir Diperbarui&quot;</strong> di bagian atas Kebijakan Privasi
          ini.
        </p>
        <p>
          Kami menyarankan pengguna untuk meninjau Kebijakan Privasi ini secara berkala
          agar tetap mengetahui bagaimana Naendi menangani informasi.
        </p>
      </div>

      <div className="privacy-block animate-on-scroll" id="section-13">
        <h2>
          <span className="sec-num" aria-hidden="true">
            13
          </span>{" "}
          Hubungi Kami
        </h2>
        <p>
          Jika Anda memiliki pertanyaan, kekhawatiran, atau permintaan mengenai Kebijakan
          Privasi ini atau praktik privasi Naendi, silakan hubungi pengembang Naendi
          melalui:
        </p>

        <div className="contact-card">
          <h3>Naendi Developers</h3>
          <p>
            Email:<a href="mailto:satriyahandha1577@gmail.com">satriyahandha1577@gmail.com</a>
          </p>
          <p>Kami berupaya merespons semua pertanyaan sesegera mungkin.</p>
        </div>
      </div>

      <div className="closing-statement">
        <strong>
          Dengan menggunakan Naendi, Anda menyatakan bahwa Anda telah membaca dan memahami
          Kebijakan Privasi ini.
        </strong>
      </div>
    </>
  );
}
