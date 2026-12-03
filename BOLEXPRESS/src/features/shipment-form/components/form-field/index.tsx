import type { PropsWithChildren } from 'react';
import { Text, TextInput, type TextInputProps } from 'react-native';

import { styles } from './styles';

type FormFieldProps = PropsWithChildren<{ label: string }>;

/** Etiqueta + contenido (cualquier control). */
export function FormField({ label, children }: FormFieldProps) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      {children}
    </>
  );
}

type TextFieldProps = TextInputProps & { label: string };

/** Etiqueta + campo de texto con el estilo del formulario. */
export function TextField({ label, multiline, style, ...inputProps }: TextFieldProps) {
  return (
    <FormField label={label}>
      <TextInput
        style={[styles.input, multiline && styles.multiline, style]}
        multiline={multiline}
        placeholderTextColor="#AAAAAA"
        {...inputProps}
      />
    </FormField>
  );
}
