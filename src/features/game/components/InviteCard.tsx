import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { Pressable, Share, StyleSheet, Text, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

import { useTheme } from '@/shared/hooks/useTheme';
import { LIGHT_COLORS } from '@/shared/styles/tokens/COLORS';

import { useInvitation } from '../hooks/useInvitation';
import { buildInviteLink, formatCountdown, formatInviteToken } from '../utils/inviteToken';

const QR_SIZE = 200;
// Contraste maximal, quel que soit le thème : un QR clair sur fond sombre se lit mal
const QR_FOREGROUND = '#000000';
const QR_BACKGROUND = LIGHT_COLORS.surface;

interface InviteCardProps {
  code: string;
  partyName: string;
  memberCount: number;
}

// Sous ce nombre de secondes, le compte à rebours passe en rouge
const EXPIRY_WARNING_S = 20;

export const InviteCard = ({ code, partyName, memberCount }: InviteCardProps) => {
  const { colors, radii, spacing, typography } = useTheme();
  const [qrVisible, setQrVisible] = useState(false);
  const { token, secondsLeft, error, renew } = useInvitation(code, memberCount);
  const link = token ? buildInviteLink(token) : null;
  const countdownColor = secondsLeft <= EXPIRY_WARNING_S ? colors.danger : colors.textSecondary;

  const invite = () => {
    if (!token) {
      return;
    }
    const message = [
      `Rejoins ma partie « ${partyName} » sur PinteFlush !`,
      `Code (valable 2 min, une seule fois) : ${formatInviteToken(token)}`,
      link,
    ].join('\n');
    void Share.share({
      title: 'Invitation PinteFlush',
      message,
    }).catch(() => undefined);
  };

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
            accessibilityLabel={token ? `Code d'invitation ${token.split('').join(' ')}` : 'Code en préparation'}
            style={[typography.title, styles.code, { color: colors.textPrimary }]}
          >
            {token ? formatInviteToken(token) : '···· ····'}
          </Text>
          {token ? (
            <Text style={[typography.caption, { color: countdownColor }]}>
              {`Expire dans ${formatCountdown(secondsLeft)} · usage unique`}
            </Text>
          ) : null}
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

      {error && (
        <Pressable accessibilityRole="button" onPress={renew}>
          <Text style={[typography.caption, { color: colors.danger }]}>{`${error} Toucher pour réessayer.`}</Text>
        </Pressable>
      )}

      {qrVisible && link && (
        <View style={[styles.qrBlock, { gap: spacing.sm }]}>
          <View
            accessible
            accessibilityRole="image"
            accessibilityLabel={`QR code d'invitation, expire dans ${secondsLeft} secondes`}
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
