import { Description, Field, Label } from '../components/fieldset';
import { Input } from '../components/input';
import { Textarea } from '../components/textarea';
import { FieldError, useFieldProps } from './form-field';

export function ProfileStep() {
  const field = useFieldProps();

  return (
    <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
      <div className="sm:col-span-4">
        <Field>
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            {...field('username')}
            type="text"
            placeholder="janesmith"
          />
          <FieldError name="username" />
        </Field>
      </div>

      <div className="col-span-full">
        <Field>
          <Label htmlFor="about">About</Label>
          <Textarea id="about" {...field('about')} rows={3} />
          <Description>Write a few sentences about yourself.</Description>
          <FieldError name="about" />
        </Field>
      </div>
    </div>
  );
}
