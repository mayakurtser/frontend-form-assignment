import { zodResolver } from '@hookform/resolvers/zod';
import { type FormEvent, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Button } from './components/button';
import { ProgressSteps } from './components/progress-steps';
import { DEFAULT_VALUES, type FormValues, formSchema } from './form-values';
import { STEPS } from './step-config';
import { AddressStep } from './steps/address-step';
import { PersonalInfoStep } from './steps/personal-info-step';
import { ProfileStep } from './steps/profile-step';

const STEP_SCREENS = [ProfileStep, PersonalInfoStep, AddressStep];
const LAST_STEP = STEPS.length - 1;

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
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === LAST_STEP;
  const CurrentStepScreen = STEP_SCREENS[currentStep];

  const goToPrevious = () => setCurrentStep((step) => Math.max(step - 1, 0));

  // Only the current step's fields are checked, so later steps don't block
  // progress. Errors appear inline and focus moves to the first invalid field.
  const goToNext = async () => {
    const isStepValid = await form.trigger(STEPS[currentStep].fields, {
      shouldFocus: true,
    });
    if (isStepValid) {
      setCurrentStep((step) => Math.min(step + 1, LAST_STEP));
    }
  };

  const submitForm = form.handleSubmit((data) => {
    console.log(data);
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
        <ProgressSteps steps={STEPS} currentStep={currentStep} />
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
                <Button type="button" plain onClick={goToPrevious}>
                  Previous
                </Button>
              )}
              {/* Distinct keys stop React from reusing the Next button as Submit,
                which would submit the form on the same click. */}
              {isLastStep ? (
                <Button key="submit" type="submit" color="indigo">
                  Submit
                </Button>
              ) : (
                <Button
                  key="next"
                  type="button"
                  color="indigo"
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
