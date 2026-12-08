import { MaterialCommunityIcons } from '@expo/vector-icons';
import { type ComponentRef, type Dispatch, type Ref, type SetStateAction, useState } from 'react';
import {
  type KeyboardTypeOptions,
  Pressable,
  type StyleProp,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';

export type AppInputRef = ComponentRef<typeof TextInput>;

interface AppInputProps {
  label: string;
  value: string;
  setValue: Dispatch<SetStateAction<string>>;
  placeholder?: string;
  keyboard?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
  /** Message affiché sous le champ (bordure en rouge). */
  error?: string | null;
  /** Aide affichée sous le champ tant qu'il n'y a pas d'erreur. */
  hint?: string;
  /** Style du conteneur racine (ex. `{ flex: 1 }` dans une ligne). */
  style?: StyleProp<ViewStyle>;
  /** Ref du TextInput (pour lui donner le focus depuis le champ précédent). */
  ref?: Ref<AppInputRef>;
  /** Touche de validation du clavier : `next` pour enchaîner, `done`/`go` sur le dernier champ. */
  returnKeyType?: TextInputProps['returnKeyType'];
  onSubmitEditing?: TextInputProps['onSubmitEditing'];
  /** `submit` garde le clavier ouvert (champ suivant), `blurAndSubmit` le ferme. */
  submitBehavior?: TextInputProps['submitBehavior'];
  /** Champ sur plusieurs lignes (ex. bio). */
  multiline?: boolean;
  maxLength?: number;
}

export const AppInput = ({
  label,
  value,
  setValue,
  placeholder,
  keyboard = 'default',
  secureTextEntry,
  autoCapitalize,
  autoComplete,
  error,
  hint,
  style,
  ref,
  returnKeyType,
  onSubmitEditing,
  submitBehavior,
  multiline,
  maxLength,
}: AppInputProps) => {
  const { colors, radii, spacing, typography } = useTheme();
  // Un champ mot de passe est masqué par défaut, l'œil permet de l'afficher
  const [hidden, setHidden] = useState(true);
  const [focused, setFocused] = useState(false);
  const inputStyle = [styles.input, multiline && styles.multiline, { color: colors.textPrimary }];
  let borderColor = focused ? colors.actionPrimary : colors.border;
  if (error) {
    borderColor = colors.danger;
  }
  const fieldStyle = [
    styles.field,
    {
      borderColor,
      borderRadius: radii.md,
      backgroundColor: colors.surface,
      paddingHorizontal: spacing.compact,
    },
  ];
  const labelStyle = [
    typography.action,
    {
      color: colors.textPrimary,
      marginBottom: spacing.xs,
    },
  ];
  return (
    <View style={style}>
      <Text style={labelStyle}>{label}</Text>
      <View style={fieldStyle}>
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          style={inputStyle}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          submitBehavior={submitBehavior}
          value={value}
          onChangeText={setValue}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          keyboardType={keyboard}
          secureTextEntry={secureTextEntry && hidden}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          multiline={multiline}
          maxLength={maxLength}
        />
        {secureTextEntry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Afficher le mot de passe' : 'Masquer le mot de passe'}
            hitSlop={8}
            onPress={() => setHidden((value) => !value)}
            style={{ paddingLeft: spacing.xs }}
          >
            <MaterialCommunityIcons
              name={hidden ? 'eye-outline' : 'eye-off-outline'}
              size={22}
              color={colors.textSecondary}
            />
          </Pressable>
        ) : null}
      </View>
      {!error && hint ? (
        <Text
          style={[
            typography.caption,
            {
              color: colors.textSecondary,
              marginTop: spacing.xs,
            },
          ]}
        >
          {hint}
        </Text>
      ) : null}
      {error && (
        <Text
          style={[
            typography.caption,
            {
              color: colors.danger,
              marginTop: spacing.xs,
            },
          ]}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  field: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
});
