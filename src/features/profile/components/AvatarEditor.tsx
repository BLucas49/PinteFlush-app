import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/shared/components/AppButton';
import { UserAvatar } from '@/shared/components/UserAvatar';
import { useTheme } from '@/shared/hooks/useTheme';
import { OVERLAY_COLORS } from '@/shared/styles/tokens/COLORS';
import { resolveAvatarUri } from '@/shared/utils/avatar';

import { useAvatarEditor } from '../hooks/useAvatarEditor';

const PREVIEW_SIZE = 160;

interface AvatarEditorProps {
  initials: string;
}

const AvatarEditor = ({ initials }: Readonly<AvatarEditorProps>) => {
  const { colors, spacing, typography } = useTheme();
  const { avatarUrl, hasAvatar, isUploading, isDeleting, isBusy, error, pickFromLibrary, takePhoto, remove } =
    useAvatarEditor();

  return (
    <View style={{ gap: spacing.lg }}>
      <View style={[styles.preview, { gap: spacing.sm }]}>
        <View>
          <UserAvatar initials={initials} uri={resolveAvatarUri(avatarUrl)} size={PREVIEW_SIZE} />
          {isBusy && (
            <View style={[StyleSheet.absoluteFill, styles.overlay]}>
              <ActivityIndicator color={OVERLAY_COLORS.content} />
            </View>
          )}
        </View>
        <Text style={[typography.caption, styles.center, { color: colors.textSecondary }]}>
          {isUploading
            ? 'Envoi de la photo…'
            : 'Visible par les autres joueurs. Sans photo, tes initiales sont affichées.'}
        </Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <AppButton icon="image-outline" onPress={pickFromLibrary} disabled={isBusy}>
          Choisir dans la galerie
        </AppButton>
        <AppButton icon="camera-outline" variant="secondary" onPress={takePhoto} disabled={isBusy}>
          Prendre une photo
        </AppButton>
        {/* Toujours affiché pour garder la mise en page stable ; grisé sans photo à supprimer */}
        <AppButton
          icon="trash-can-outline"
          variant="ghost"
          textColor={colors.danger}
          onPress={remove}
          loading={isDeleting}
          disabled={isBusy || !hasAvatar}
        >
          Supprimer la photo
        </AppButton>
      </View>

      {error && <Text style={[typography.caption, styles.center, { color: colors.danger }]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  preview: {
    alignItems: 'center',
  },
  center: {
    textAlign: 'center',
  },
  overlay: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: PREVIEW_SIZE / 2,
    backgroundColor: OVERLAY_COLORS.background,
  },
});

export default AvatarEditor;
