import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Button } from './components/button';
import { ProgressSteps } from './components/progress-steps';
import { DEFAULT_VALUES, type FormValues } from './form-values';
import { STEPS } from './step-config';
import { AddressStep } from './steps/address-step';
import { PersonalInfoStep } from './steps/personal-info-step';
import { ProfileStep } from './steps/profile-step';

const STEP_SCREENS = [ProfileStep, PersonalInfoStep, AddressStep];
const LAST_STEP = STEPS.length - 1;

function App() {
  // Values live in the form instance, so they survive a step's fields
  // unmounting when the user moves to another step.
  const form = useForm<FormValues>({ defaultValues: DEFAULT_VALUES });
  const [currentStep, setCurrentStep] = useState(0);
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === LAST_STEP;
  const CurrentStepScreen = STEP_SCREENS[currentStep];

  const goToPrevious = () => setCurrentStep((step) => Math.max(step - 1, 0));
  const goToNext = () =>
    setCurrentStep((step) => Math.min(step + 1, LAST_STEP));

  const onSubmit = (data: FormValues) => {
    // Pressing Enter on an earlier step moves forward instead of submitting.
    if (!isLastStep) {
      goToNext();
      return;
    }
    console.log(data);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 flex items-center justify-center w-full p-8">
      <div className="w-2xl">
        <ProgressSteps steps={STEPS} currentStep={currentStep} />
        <FormProvider {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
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
