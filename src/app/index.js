import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BannerPromo from '@/components/BannerPromo';
import KartuProduk from '@/components/KartuProduk';
import WARNA from '@/constants/warna';
import { DAFTAR_PRODUK } from '@/data/produk';

export default function Beranda() {
  return (
    <SafeAreaView style={styles.layar} edges={['top']}>
      <ScrollView
        style={styles.layar}
        contentContainerStyle={styles.isi}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.namaAplikasi}>Etalase</Text>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Temukan produk favoritmu</Text>

        <BannerPromo
          judul="Diskon Akhir Pekan"
          keterangan="Hemat hingga 30% untuk produk pilihan"
        />

        <View style={styles.barisJudulKatalog}>
          <Text style={styles.judulKatalog}>Katalog Produk</Text>
          <Text style={styles.jumlahProduk}>
            {DAFTAR_PRODUK.length} produk
          </Text>
        </View>

        <View style={styles.grid}>
          {DAFTAR_PRODUK.map((produk) => (
            <KartuProduk key={produk.id} produk={produk} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  isi: {
    padding: 16,
    paddingBottom: 28,
  },
  namaAplikasi: {
    fontSize: 28,
    fontWeight: '800',
    color: WARNA.teksUtama,
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksSekunder,
  },
  judul: {
    fontSize: 22,
    fontWeight: '700',
    color: WARNA.teksUtama,
    marginTop: 4,
    marginBottom: 16,
  },
  barisJudulKatalog: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  judulKatalog: {
    fontSize: 18,
    fontWeight: '700',
    color: WARNA.teksUtama,
  },
  jumlahProduk: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.teksSekunder,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
