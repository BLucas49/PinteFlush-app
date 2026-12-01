import { type ComponentRef, type Dispatch, type Ref, type SetStateAction } from 'react';
import {
  type KeyboardTypeOptions,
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
  /** Style du conteneur racine (ex. `{ flex: 1 }` dans une ligne). */
  style?: StyleProp<ViewStyle>;
  /** Ref du TextInput (pour lui donner le focus depuis le champ précédent). */
  ref?: Ref<AppInputRef>;
  /** Touche de validation du clavier : `next` pour enchaîner, `done`/`go` sur le dernier champ. */
  returnKeyType?: TextInputProps['returnKeyType'];
  onSubmitEditing?: TextInputProps['onSubmitEditing'];
  /** `submit` garde le clavier ouvert (champ suivant), `blurAndSubmit` le ferme. */
  submitBehavior?: TextInputProps['submitBehavior'];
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
  style,
  ref,
  returnKeyType,
  onSubmitEditing,
  submitBehavior,
}: AppInputProps) => {
  const { colors, radii, spacing, typography } = useTheme();
  const inputStyle = [typography.body, styles.input, { color: colors.textPrimary }];
  const fieldStyle = [
    styles.field,
    {
      borderColor: error ? colors.danger : colors.border,
      borderRadius: radii.md,
      backgroundColor: colors.surface,
      paddingHorizontal: spacing.compact,
    },
  ];
  const labelStyle = [
    typography.caption,
    styles.label,
    {
      color: colors.textSecondary,
      marginBottom: spacing.xs,
    },
  ];
  return (
    <View style={style}>
      <Text style={labelStyle}>{label}</Text>
      <View style={fieldStyle}>
        <TextInput
          ref={ref}
          style={inputStyle}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          submitBehavior={submitBehavior}
          value={value}
          onChangeText={setValue}
          placeholder={placeholder}
          placeholderTextColor={colors.border}
          keyboardType={keyboard}
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          aria-invalid={!!error}
        />
      </View>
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
  label: { fontWeight: '600' },
  field: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 46,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
  },
});
