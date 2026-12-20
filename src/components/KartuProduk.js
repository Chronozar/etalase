import { Ionicons } from '@expo/vector-icons';
import { Image, StyleSheet, Text, View } from 'react-native';
import WARNA from '@/constants/warna';
import { formatKategori, formatRupiah } from '@/utils/format';

/**
 * Kartu produk reusable untuk menampilkan ringkasan produk pada grid etalase.
 */
export default function KartuProduk({ produk }) {
  return (
    <View style={styles.kartu}>
      <View style={styles.wadahGambar}>
        <Image
          source={{ uri: produk.thumbnail }}
          style={styles.gambar}
          resizeMode="contain"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.kategori} numberOfLines={1}>
          {formatKategori(produk.category)}
        </Text>

        <Text style={styles.nama} numberOfLines={2}>
          {produk.title}
        </Text>

        <View style={styles.rating}>
          <Ionicons name="star" size={14} color={WARNA.bintang} />
          <Text style={styles.teksRating}>{produk.rating.toFixed(1)}</Text>
        </View>

        <Text style={styles.harga}>{formatRupiah(produk.price)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  kartu: {
    width: '48%',
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: WARNA.garis,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: WARNA.bayangan,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  wadahGambar: {
    backgroundColor: WARNA.permukaan,
    padding: 12,
  },
  gambar: {
    width: '100%',
    aspectRatio: 1,
  },
  info: {
    padding: 12,
    gap: 4,
    flex: 1,
    justifyContent: 'space-between',
  },
  kategori: {
    fontSize: 11,
    fontWeight: '700',
    color: WARNA.utama,
    textTransform: 'uppercase',
  },
  nama: {
    fontSize: 14,
    fontWeight: '700',
    color: WARNA.teksUtama,
    lineHeight: 18,
    minHeight: 36,
  },
  harga: {
    fontSize: 14,
    fontWeight: '800',
    color: WARNA.utama,
    marginTop: 2,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  teksRating: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.teksSekunder,
  },
});
