import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { useTheme } from '@/shared/hooks/useTheme';
import { LIGHT_COLORS } from '@/shared/styles/tokens/COLORS';

import { buildLobbyLink, formatGameCode } from '../utils/gameCode';

const QR_SIZE = 200;
// Contraste maximal, quel que soit le thème : un QR clair sur fond sombre se lit mal
const QR_FOREGROUND = '#000000';
const QR_BACKGROUND = LIGHT_COLORS.surface;

interface InviteCardProps {
  code: string;
  partyName: string;
}

export const InviteCard = ({ code, partyName }: InviteCardProps) => {
  const { colors, radii, spacing, typography } = useTheme();
  const [qrVisible, setQrVisible] = useState(false);
  const link = buildLobbyLink(code);

  const invite = () =>
    Share.share({
      title: 'Invitation PinteFlush',
      message: `Rejoins ma partie « ${partyName} » sur PinteFlush !\nCode : ${formatGameCode(code)}\n${link}`,
    }).catch(() => undefined);

  const chip = [
    styles.chip,
    {
      backgroundColor: colors.surface,
      borderRadius: radii.md,
      paddingHorizontal: spacing.compact,
      paddingVertical: spacing.sm,
      gap: spacing.xs,
    },
  ];

  return (
    <View
      style={{
        backgroundColor: colors.surfaceViolet,
        borderRadius: radii.lg,
        padding: spacing.md,
        gap: spacing.md,
      }}
    >
      <View style={styles.row}>
        <View style={styles.codeBlock}>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>CODE D&apos;INVITATION</Text>
          <Text
            selectable
            accessibilityLabel={`Code d'invitation ${code.split('').join(' ')}`}
            style={[typography.title, styles.code, { color: colors.textPrimary }]}
          >
            {formatGameCode(code)}
          </Text>
        </View>
        <View style={[styles.actions, { gap: spacing.sm }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={qrVisible ? 'Masquer le QR code' : 'Afficher le QR code'}
            accessibilityState={{ expanded: qrVisible }}
            onPress={() => setQrVisible((visible) => !visible)}
            style={chip}
          >
            <MaterialCommunityIcons name="qrcode" size={18} color={colors.actionPrimary} />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="Inviter des joueurs" onPress={invite} style={chip}>
            <MaterialCommunityIcons name="share-variant-outline" size={16} color={colors.actionPrimary} />
            <Text style={[typography.action, { color: colors.actionPrimary }]}>Inviter</Text>
          </Pressable>
        </View>
      </View>

      {qrVisible && (
        <View style={[styles.qrBlock, { gap: spacing.sm }]}>
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel={`QR code de la partie ${formatGameCode(code)}`}
            style={{
              backgroundColor: QR_BACKGROUND,
              borderRadius: radii.md,
              padding: spacing.compact,
            }}
          >
            <QRCode value={link} size={QR_SIZE} color={QR_FOREGROUND} backgroundColor={QR_BACKGROUND} ecl="M" />
          </View>
          <Text style={[typography.caption, styles.center, { color: colors.textSecondary }]}>
            À scanner depuis « Rejoindre » dans PinteFlush, ou avec l&apos;appareil photo du téléphone.
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  codeBlock: { flexShrink: 1 },
  code: { letterSpacing: 1 },
  actions: { flexDirection: 'row' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 40,
  },
  qrBlock: { alignItems: 'center' },
  center: { textAlign: 'center' },
});
