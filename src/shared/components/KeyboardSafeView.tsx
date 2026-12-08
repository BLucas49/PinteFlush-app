import { type ComponentRef, type PropsWithChildren, useRef, useState } from 'react';
import { KeyboardAvoidingView, type StyleProp, StyleSheet, View, type ViewStyle } from 'react-native';

interface KeyboardSafeViewProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>;
}

/**
 * Remonte le contenu au-dessus du clavier (Android edge-to-edge : la fenêtre ne se redimensionne plus).
 * La position de la vue à l'écran est mesurée : pas besoin de connaître la hauteur du header.
 */
export function KeyboardSafeView({ style, children }: KeyboardSafeViewProps) {
  const ref = useRef<ComponentRef<typeof View>>(null);
  const [offset, setOffset] = useState(0);

  return (
    <View
      ref={ref}
      collapsable={false}
      style={[styles.flex, style]}
      onLayout={() => ref.current?.measureInWindow((_x, y) => setOffset(y))}
    >
      <KeyboardAvoidingView style={styles.flex} behavior="padding" keyboardVerticalOffset={offset}>
        {children}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
