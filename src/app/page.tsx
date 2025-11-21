"use client";

import { useState } from "react";
import { OnboardingFlow } from "@/components/custom/onboarding-flow";
import { TrainingDashboard } from "@/components/custom/training-dashboard";

export default function Home() {
  const [userProfile, setUserProfile] = useState<any>(null);

  const handleOnboardingComplete = (profile: any) => {
    setUserProfile(profile);
  };

  if (!userProfile) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return <TrainingDashboard userProfile={userProfile} />;
}
