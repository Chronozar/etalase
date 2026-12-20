import { StyleSheet, Text, View } from 'react-native';
import WARNA from '@/constants/warna';

/**
 * Banner promo reusable untuk menampilkan informasi penawaran pada etalase.
 */
export default function BannerPromo({ judul, keterangan }) {
  return (
    <View style={styles.banner}>
      <View style={styles.lencana}>
        <Text style={styles.teksLencana}>PROMO</Text>
      </View>
      <Text style={styles.judul}>{judul}</Text>
      <Text style={styles.keterangan}>{keterangan}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: WARNA.utama,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  lencana: {
    alignSelf: 'flex-start',
    backgroundColor: WARNA.utamaLembut,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  teksLencana: {
    fontSize: 11,
    fontWeight: '800',
    color: WARNA.utama,
    letterSpacing: 0.5,
  },
  judul: {
    fontSize: 18,
    fontWeight: '800',
    color: WARNA.putih,
    marginBottom: 4,
  },
  keterangan: {
    fontSize: 13,
    color: WARNA.utamaLembut,
    lineHeight: 19,
  },
});
