import { zodResolver } from '@hookform/resolvers/zod';
import { type FormEvent, type MouseEvent, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Button } from './components/button';
import { ProgressSteps } from './components/progress-steps';
import {
  DEFAULT_VALUES,
  type FieldName,
  type FormValues,
  formSchema,
} from './form-values';
import { STEPS } from './step-config';
import { AddressStep } from './steps/address-step';
import { PersonalInfoStep } from './steps/personal-info-step';
import { ProfileStep } from './steps/profile-step';

const STEP_SCREENS = [ProfileStep, PersonalInfoStep, AddressStep];
const LAST_STEP = STEPS.length - 1;

// Footer buttons keep focus in the current field on mousedown. Otherwise the
// field blurs first, its error line appears or disappears, the footer jumps,
// and the mouseup lands off the button so the click is lost.
const keepFieldFocus = (event: MouseEvent) => event.preventDefault();

function App() {
  // Values live in the form instance, so they survive a step's fields
  // unmounting when the user moves to another step.
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: DEFAULT_VALUES,
    // Show a field's error once the user leaves it, then re-check on every
    // change so the message clears as soon as the value is fixed.
    mode: 'onTouched',
  });
  const [currentStep, setCurrentStep] = useState(0);
  // Highest step reached, so the progress bar keeps earlier steps complete
  // when the user goes back.
  const [furthestStep, setFurthestStep] = useState(0);
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === LAST_STEP;
  const CurrentStepScreen = STEP_SCREENS[currentStep];

  const goToPrevious = () => setCurrentStep(Math.max(currentStep - 1, 0));

  // `trigger` shows errors but doesn't mark fields as touched, and in
  // 'onTouched' mode only touched fields re-check while typing. Touching them
  // lets an error from a blocked Next clear as soon as the value is fixed.
  const markTouched = (fields: readonly FieldName[]) => {
    for (const name of fields) {
      form.setValue(name, form.getValues(name), { shouldTouch: true });
    }
  };

  // Only the current step's fields are checked, so later steps don't block
  // progress. Errors appear inline and focus moves to the first invalid field.
  const goToNext = async () => {
    const { fields } = STEPS[currentStep];
    const isStepValid = await form.trigger(fields, { shouldFocus: true });
    if (!isStepValid) {
      markTouched(fields);
      return;
    }
    // Based on the step this call started on, so overlapping calls can't
    // skip a step's validation.
    const nextStep = Math.min(currentStep + 1, LAST_STEP);
    setCurrentStep(nextStep);
    setFurthestStep(Math.max(furthestStep, nextStep));
  };

  // Earlier steps were already validated on Next, and `step-config.ts` fails
  // the build if a field isn't on any step, so errors here are always on the
  // current (last) step.
  const submitForm = form.handleSubmit((data) => {
    console.log(data);
    // A valid submit completes the last step too, so it stays marked
    // complete if the user goes back afterwards.
    setFurthestStep(STEPS.length);
  });

  // Pressing Enter on an earlier step behaves like Next; only the last step
  // validates the whole form and submits.
  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (isLastStep) {
      submitForm(event);
      return;
    }
    event.preventDefault();
    goToNext();
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-center w-full p-8">
      <div className="w-2xl">
        <ProgressSteps
          steps={STEPS}
          currentStep={currentStep}
          furthestStep={furthestStep}
        />
        <FormProvider {...form}>
          <form
            noValidate
            onSubmit={handleFormSubmit}
            className="bg-white mt-8 w-full shadow-xs outline outline-gray-900/5 sm:rounded-xl md:col-span-2 dark:bg-gray-800/50 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10"
          >
            <div className="px-4 py-6 sm:p-8">
              <CurrentStepScreen />
            </div>

            <div className="flex items-center justify-end gap-x-6 border-t border-gray-900/10 px-4 py-4 sm:px-8 dark:border-white/10">
              {!isFirstStep && (
                <Button
                  type="button"
                  plain
                  onMouseDown={keepFieldFocus}
                  onClick={goToPrevious}
                >
                  Previous
                </Button>
              )}
              {/* Distinct keys stop React from reusing the Next button as Submit,
                which would submit the form on the same click. */}
              {isLastStep ? (
                <Button
                  key="submit"
                  type="submit"
                  color="indigo"
                  onMouseDown={keepFieldFocus}
                >
                  Submit
                </Button>
              ) : (
                <Button
                  key="next"
                  type="button"
                  color="indigo"
                  onMouseDown={keepFieldFocus}
                  onClick={goToNext}
                >
                  Next
                </Button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
}

export default App;
