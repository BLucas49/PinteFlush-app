import { MaterialCommunityIcons } from '@expo/vector-icons';
import { type Dispatch, type Ref, type SetStateAction, useState } from 'react';
import {
  type KeyboardTypeOptions,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type TextInputInstance,
  type TextInputProps,
  View,
} from 'react-native';

import { useTheme } from '@/shared/hooks/useTheme';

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
  /** Permet de donner le focus au champ depuis le champ précédent. */
  ref?: Ref<TextInputInstance>;
  /** Touche « Entrée » du clavier : `next` pour passer au champ suivant, `done` pour valider. */
  returnKeyType?: TextInputProps['returnKeyType'];
  onSubmitEditing?: () => void;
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
  ref,
  returnKeyType,
  onSubmitEditing,
}: AppInputProps) => {
  const { colors, radii, spacing, typography } = useTheme();
  // Un champ mot de passe est masqué par défaut, l'œil permet de l'afficher
  const [hidden, setHidden] = useState(true);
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
    <View>
      <Text style={labelStyle}>{label}</Text>
      <View style={fieldStyle}>
        <TextInput
          style={inputStyle}
          value={value}
          onChangeText={setValue}
          placeholder={placeholder}
          placeholderTextColor={colors.border}
          keyboardType={keyboard}
          secureTextEntry={secureTextEntry && hidden}
          autoCapitalize={autoCapitalize}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          ref={ref}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          // Sur « Suivant », le clavier reste ouvert pendant que le focus passe au champ suivant
          submitBehavior={returnKeyType === 'next' ? 'submit' : 'blurAndSubmit'}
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
