import React from 'react';
import ProductLanding from '../src/components/ProductLanding/ProductLanding';

export default function CaloriesLandingPage() {
  return (
    <ProductLanding
      path="/calories"
      name="AI Calorie Tracker"
      title="Free AI Calorie Tracker: Snap a Photo to Count Calories | FreeSurf"
      description="Free alternative to MyFitnessPal and Cal AI. Take a photo of your meal to estimate calories, protein, carbs and fat, and track your daily goal. For Android."
      eyebrow="FreeSurf Calorie Tracker"
      headline="Count calories with a photo"
      intro="Snap a picture of your meal and the app estimates calories, protein, carbs and fat for each food on the plate. Adjust anything that looks off, and track your day and week at a glance."
      actions={[
        {
          label: 'Get it on Google Play',
          href: 'https://play.google.com/store/apps/details?id=tools.freesurf.calorietracker',
          primary: true,
        },
      ]}
      availabilityNote="iPhone version coming soon."
      steps={[
        { title: 'Take a photo', body: 'Use the camera, or pick a photo from your library.' },
        { title: 'Check the estimate', body: 'Each food is listed with calories and macros. Edit anything that looks wrong.' },
        { title: 'Track your progress', body: 'See today against your goal, and your week in a simple chart.' },
      ]}
      features={[
        { title: 'Photo food recognition', body: 'AI picks out each item on the plate and estimates its nutrition.' },
        { title: 'Calories and macros', body: 'Calories, protein, carbs and fat for every item.' },
        { title: 'Quick add', body: 'Log foods you already know without taking a photo.' },
        { title: 'Edit anything', body: 'You know your food best: change or delete any item.' },
        { title: 'Daily ring and weekly chart', body: 'See at a glance how today and this week are going.' },
        { title: 'Calorie goal', body: 'Set a daily target and track against it.' },
      ]}
      uses={[
        { title: 'Losing weight', body: 'Stay within a daily calorie target without weighing and typing every ingredient.' },
        { title: 'Building muscle', body: 'Keep an eye on protein as well as calories.' },
        { title: 'Eating out', body: 'Get a reasonable estimate for meals without a nutrition label.' },
        { title: 'Building awareness', body: 'Learn roughly what your usual meals contain.' },
      ]}
      about={[
        {
          heading: 'Instead of MyFitnessPal or Cal AI',
          paragraphs: [
            "Photo logging is usually the part you pay for. In MyFitnessPal, meal scan comes with Premium, at $19.99 a month or $79.99 a year. Cal AI starts with a 3-day trial. FreeSurf's calorie tracker includes a monthly allowance of photo scans for free, and you can type in foods with quick add.",
            "MyFitnessPal is the better choice if you want barcode scanning, exercise tracking, or a connection to a watch or fitness app. Ours is for people who want a quick estimate and a daily total. (MyFitnessPal and Cal AI details are from their own sites, December 29, 2026.)",
          ],
        },
      ]}
      faqs={[
        {
          question: 'Is the calorie tracker free?',
          answer: 'Yes, it is free to download and use. A subscription in the app removes ads.',
        },
        {
          question: 'How accurate are the estimates?',
          answer: 'They are estimates from a photo, so portion sizes and hidden ingredients can throw them off. You can edit any item to match what you actually ate.',
        },
        {
          question: 'Can I log food without a photo?',
          answer: 'Yes. Use quick add for foods you already know.',
        },
        {
          question: 'Is it available on iPhone?',
          answer: 'The Android app is on Google Play now. The iPhone version is coming soon.',
        },
      ]}
      logo="/brand/calories.png"
      category="HealthApplication"
      operatingSystems="Android"
    />
  );
}
