import { Description, Field, Label } from '../components/fieldset';
import { Input } from '../components/input';
import { Textarea } from '../components/textarea';

export function ProfileStep() {
  return (
    <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
      <div className="sm:col-span-4">
        <Field>
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            name="username"
            type="text"
            placeholder="janesmith"
          />
        </Field>
      </div>

      <div className="col-span-full">
        <Field>
          <Label htmlFor="about">About</Label>
          <Textarea id="about" name="about" rows={3} defaultValue={''} />
          <Description>Write a few sentences about yourself.</Description>
        </Field>
      </div>
    </div>
  );
}
