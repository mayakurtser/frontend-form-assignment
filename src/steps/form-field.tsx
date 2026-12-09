import { useFormContext } from 'react-hook-form';
import { ErrorMessage } from '../components/fieldset';
import type { FieldName, FormValues } from '../form-values';

/**
 * Returns a function that wires a field to the form: register props plus
 * `invalid`, which the inputs turn into red-border styling and aria-invalid.
 */
export function useFieldProps() {
  const {
    register,
    formState: { errors },
  } = useFormContext<FormValues>();

  return (name: FieldName) => ({
    ...register(name),
    invalid: Boolean(errors[name]),
  });
}

/** Inline error for a field; renders nothing while the field is valid. */
export function FieldError({ name }: { name: FieldName }) {
  const {
    formState: { errors },
  } = useFormContext<FormValues>();
  const message = errors[name]?.message;

  // `Field` only spaces an error that directly follows the control, so set the
  // gap here too; it also covers an error below a description (e.g. About).
  return message ? (
    <ErrorMessage className="mt-3">{message}</ErrorMessage>
  ) : null;
}
