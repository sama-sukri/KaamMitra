export type Language = 'en' | 'kn' | 'hi';

export interface Strings {
  appName: string;
  tagline: string;
  speakToFind: string;
  tapMic: string;
  listening: string;
  stop: string;
  orType: string;
  typePlaceholder: string;
  findWork: string;
  transcript: string;
  searching: string;
  noJobs: string;
  noJobsHint: string;
  jobTitle: string;
  location: string;
  dailyWage: string;
  duration: string;
  contact: string;
  interested: string;
  nextJob: string;
  repeat: string;
  interestConfirmed: string;
  interestConfirmedDesc: string;
  startOver: string;
  resultsFor: string;
  skillLabel: string;
  detectedSkill: string;
  detectedLocation: string;
  detectedAvailability: string;
  notDetected: string;
  micUnsupported: string;
  micUnsupportedHint: string;
  micError: string;
  ttsUnsupported: string;
  speechNotRecognized: string;
  tryAgain: string;
  demoLabel: string;
  listeningHint: string;
  processing: string;
  xJobsFound: string;

  // Home screen
  findWorkDesc: string;
  hireWorkers: string;
  hireWorkersDesc: string;
  homeIntro: string;

  // Employer flow
  speakToPost: string;
  postExample: string;
  orTypeJob: string;
  typeJobPlaceholder: string;
  postJob: string;
  reviewPost: string;
  reviewPostDesc: string;
  workersNeeded: string;
  editBeforePost: string;
  confirmPost: string;
  editDetails: string;
  jobPosted: string;
  jobPostedDesc: string;
  postAnother: string;
  postedLabel: string;
  detectedWorkers: string;
  detectedWage: string;
  detectedDuration: string;
  notSpecified: string;
  contactNameLabel: string;
  contactPhoneLabel: string;
  contactHint: string;
  missingDetails: string;
  missingDetailsHint: string;
  listeningHintEmployer: string;
  postedJobsHeading: string;
  backHome: string;
  employerContactDefault: string;
}

const en: Strings = {
  appName: 'KaamMitra',
  tagline: 'Work Should Find Workers, Not the Other Way Around.',
  speakToFind: 'Speak to Find Work',
  tapMic: 'Tap the mic and speak',
  listening: 'Listening…',
  stop: 'Stop',
  orType: 'Or type your request',
  typePlaceholder: 'e.g. I am a plumber looking for work near Bengaluru tomorrow',
  findWork: 'Find Work',
  transcript: 'You said',
  searching: 'Finding nearby work…',
  noJobs: 'No matching jobs found',
  noJobsHint: 'Try a different skill like plumber, painter, electrician, cleaner or construction helper.',
  jobTitle: 'Job',
  location: 'Location',
  dailyWage: 'Daily Wage',
  duration: 'Duration',
  contact: 'Contact',
  interested: 'Interested',
  nextJob: 'Next Job',
  repeat: 'Repeat',
  interestConfirmed: 'Interest Expressed!',
  interestConfirmedDesc: 'You have expressed interest in this job. The contractor will be notified.',
  startOver: 'Start Over',
  resultsFor: 'Results for',
  skillLabel: 'Skill',
  detectedSkill: 'Skill',
  detectedLocation: 'Location',
  detectedAvailability: 'Availability',
  notDetected: 'Not detected',
  micUnsupported: 'Speech recognition is not supported in this browser.',
  micUnsupportedHint: 'Use the text box below to type your request instead. For voice input, try Chrome on Android or desktop.',
  micError: 'Microphone access was blocked or unavailable. Please allow microphone access and try again.',
  ttsUnsupported: 'This browser cannot read text aloud. Job details are shown on screen.',
  speechNotRecognized: 'Could not hear you clearly. Please try again.',
  tryAgain: 'Try Again',
  demoLabel: 'Demo listings — not verified real vacancies',
  listeningHint: 'Speak now. Say your skill, location and when you are free.',
  processing: 'Understanding your request…',
  xJobsFound: 'jobs found near you',

  findWorkDesc: 'I am looking for a job',
  hireWorkers: 'Hire Workers',
  hireWorkersDesc: 'I want to post a job vacancy',
  homeIntro: 'How can we help you today?',

  speakToPost: 'Speak to Post a Job',
  postExample: 'e.g. I need two plumbers near Bengaluru for two days. Payment is 800 rupees per day.',
  orTypeJob: 'Or type your job requirement',
  typeJobPlaceholder: 'e.g. I need two plumbers near Indiranagar for two days, 800 rupees per day',
  postJob: 'Post Job',
  reviewPost: 'Review Your Job Posting',
  reviewPostDesc: 'Please check these details before posting.',
  workersNeeded: 'Workers Needed',
  editBeforePost: 'You can edit any detail below before posting.',
  confirmPost: 'Confirm & Post',
  editDetails: 'Edit Details',
  jobPosted: 'Job Posted Successfully!',
  jobPostedDesc: 'Your job is now live. Workers searching for work will see it in their results.',
  postAnother: 'Post Another Job',
  postedLabel: 'User-posted demo listing',
  detectedWorkers: 'Workers',
  detectedWage: 'Wage / day',
  detectedDuration: 'Duration',
  notSpecified: 'Not specified',
  contactNameLabel: 'Your Name',
  contactPhoneLabel: 'Your Phone',
  contactHint: 'Workers who are interested will contact this number.',
  missingDetails: 'Some details are missing',
  missingDetailsHint: 'Please fill in the skill, location, wage and number of workers before posting.',
  listeningHintEmployer: 'Speak now. Say the skill, how many workers, location, duration and payment.',
  postedJobsHeading: 'Recently Posted Jobs',
  backHome: 'Home',
  employerContactDefault: 'Not provided',
};

const kn: Strings = {
  appName: 'ಕಾಮ್‌ಮಿತ್ರ',
  tagline: 'ಕೆಲಸವು ಕಾರ್ಮಿಕರನ್ನು ಹುಡುಕಬೇಕು, ಕಾರ್ಮಿಕರು ಕೆಲಸವನ್ನಲ್ಲ.',
  speakToFind: 'ಕೆಲಸ ಹುಡುಕಲು ಮಾತನಾಡಿ',
  tapMic: 'ಮೈಕ್ ಒತ್ತಿ ಮಾತನಾಡಿ',
  listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ…',
  stop: 'ನಿಲ್ಲಿಸಿ',
  orType: 'ಅಥವಾ ನಿಮ್ಮ ಮನವಿ ಟೈಪ್ ಮಾಡಿ',
  typePlaceholder: 'ಉದಾ. ನಾನು ಪ್ಲಂಬರ್, ಬೆಂಗಳೂರಿನ ಬಳಿ ಕೆಲಸ ಹುಡುಕುತ್ತಿದ್ದೇನೆ',
  findWork: 'ಕೆಲಸ ಹುಡುಕಿ',
  transcript: 'ನೀವು ಹೇಳಿದ್ದು',
  searching: 'ಹತ್ತಿರದ ಕೆಲಸ ಹುಡುಕುತ್ತಿದೆ…',
  noJobs: 'ಯಾವುದೇ ಕೆಲಸ ಸಿಗಲಿಲ್ಲ',
  noJobsHint: 'ಬೇರೆ ಕೌಶಲ್ಯ ಪ್ರಯತ್ನಿಸಿ — ಪ್ಲಂಬರ್, ಪೇಂಟರ್, ಎಲೆಕ್ಟ್ರಿಷಿಯನ್, ಕ್ಲೀನರ್ ಅಥವಾ ಕಟ್ಟಡ ಸಹಾಯಕ.',
  jobTitle: 'ಕೆಲಸ',
  location: 'ಸ್ಥಳ',
  dailyWage: 'ದೈನಂದಿನ ಸಂಭಳ',
  duration: 'ಅವಧಿ',
  contact: 'ಸಂಪರ್ಕ',
  interested: 'ಆಸಕ್ತಿ ಇದೆ',
  nextJob: 'ಮುಂದಿನ ಕೆಲಸ',
  repeat: 'ಮತ್ತೆ ಹೇಳಿ',
  interestConfirmed: 'ಆಸಕ್ತಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ!',
  interestConfirmedDesc: 'ನೀವು ಈ ಕೆಲಸದಲ್ಲಿ ಆಸಕ್ತಿ ತೋರಿದ್ದೀರಿ. ಕಾಂಟ್ರಾಕ್ಟರ್‌ಗೆ ತಿಳಿಸಲಾಗುವುದು.',
  startOver: 'ಮರುಪ್ರಾರಂಭ',
  resultsFor: 'ಇವುಗಳಿಗೆ ಫಲಿತಾಂಶ',
  skillLabel: 'ಕೌಶಲ್ಯ',
  detectedSkill: 'ಕೌಶಲ್ಯ',
  detectedLocation: 'ಸ್ಥಳ',
  detectedAvailability: 'ಲಭ್ಯತೆ',
  notDetected: 'ಪತ್ತೆಯಾಗಿಲ್ಲ',
  micUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಇಲ್ಲ.',
  micUnsupportedHint: 'ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ. ಧ್ವನಿಗಾಗಿ Chrome ಬಳಸಿ.',
  micError: 'ಮೈಕ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಅನುಮತಿ ನೀಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  ttsUnsupported: 'ಈ ಬ್ರೌಸರ್ ಓದಲಾಗದು. ವಿವರಗಳು ಪರದೆಯಲ್ಲಿವೆ.',
  speechNotRecognized: 'ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
  demoLabel: 'ಡೆಮೊ ಪಟ್ಟಿಗಳು — ನಿಜವಾದ ಖಾಲಿ ಹುದ್ದೆಗಳಲ್ಲ',
  listeningHint: 'ಈಗ ಮಾತನಾಡಿ. ನಿಮ್ಮ ಕೌಶಲ್ಯ, ಸ್ಥಳ ಹೇಳಿ.',
  processing: 'ನಿಮ್ಮ ಮನವಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತಿದೆ…',
  xJobsFound: 'ಕೆಲಸಗಳು ಸಿಕ್ಕಿವೆ',

  findWorkDesc: 'ನಾನು ಕೆಲಸ ಹುಡುಕುತ್ತಿದ್ದೇನೆ',
  hireWorkers: 'ಕಾರ್ಮಿಕರನ್ನು ನೇಮಿಸಿ',
  hireWorkersDesc: 'ನಾನು ಕೆಲಸದ ಖಾಲಿ ಹುದ್ದೆ ಪೋಸ್ಟ್ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ',
  homeIntro: 'ಇಂದು ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',

  speakToPost: 'ಕೆಲಸ ಪೋಸ್ಟ್ ಮಾಡಲು ಮಾತನಾಡಿ',
  postExample: 'ಉದಾ. ನನಗೆ ಇಬ್ಬರು ಪ್ಲಂಬರ್ ಬೇಕು, ಬೆಂಗಳೂರಿನ ಬಳಿ, ಎರಡು ದಿನ. ದಿನಕ್ಕೆ 800 ರೂಪಾಯಿ.',
  orTypeJob: 'ಅಥವಾ ನಿಮ್ಮ ಕೆಲಸದ ಅವಶ್ಯಕತೆ ಟೈಪ್ ಮಾಡಿ',
  typeJobPlaceholder: 'ಉದಾ. ನನಗೆ ಇಬ್ಬರು ಪ್ಲಂಬರ್ ಬೇಕು ಇಂದಿರಾನಗರ, ಎರಡು ದಿನ, ದಿನಕ್ಕೆ 800 ರೂಪಾಯಿ',
  postJob: 'ಕೆಲಸ ಪೋಸ್ಟ್ ಮಾಡಿ',
  reviewPost: 'ನಿಮ್ಮ ಕೆಲಸದ ಪೋಸ್ಟಿಂಗ್ ಪರಿಶೀಲಿಸಿ',
  reviewPostDesc: 'ಪೋಸ್ಟ್ ಮಾಡುವ ಮೊದಲು ಈ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
  workersNeeded: 'ಬೇಕಾದ ಕಾರ್ಮಿಕರು',
  editBeforePost: 'ಪೋಸ್ಟ್ ಮಾಡುವ ಮೊದಲು ಯಾವುದೇ ವಿವರ ಸಂಪಾದಿಸಬಹುದು.',
  confirmPost: 'ದೃಢೀಕರಿಸಿ ಮತ್ತು ಪೋಸ್ಟ್ ಮಾಡಿ',
  editDetails: 'ವಿವರಗಳು ಸಂಪಾದಿಸಿ',
  jobPosted: 'ಕೆಲಸ ಯಶಸ್ವಿಯಾಗಿ ಪೋಸ್ಟ್ ಆಯಿತು!',
  jobPostedDesc: 'ನಿಮ್ಮ ಕೆಲಸ ಈಗ ಲೈವ್ ಆಗಿದೆ. ಕೆಲಸ ಹುಡುಕುವ ಕಾರ್ಮಿಕರು ಇದನ್ನು ನೋಡುತ್ತಾರೆ.',
  postAnother: 'ಇನ್ನೊಂದು ಕೆಲಸ ಪೋಸ್ಟ್ ಮಾಡಿ',
  postedLabel: 'ಬಳಕೆದಾರ-ಪೋಸ್ಟ್ ಡೆಮೊ ಪಟ್ಟಿ',
  detectedWorkers: 'ಕಾರ್ಮಿಕರು',
  detectedWage: 'ಸಂಭಳ / ದಿನ',
  detectedDuration: 'ಅವಧಿ',
  notSpecified: 'ಹೇಳಿಲ್ಲ',
  contactNameLabel: 'ನಿಮ್ಮ ಹೆಸರು',
  contactPhoneLabel: 'ನಿಮ್ಮ ಫೋನ್',
  contactHint: 'ಆಸಕ್ತ ಕಾರ್ಮಿಕರು ಈ ಸಂಖ್ಯೆಗೆ ಸಂಪರ್ಕಿಸುತ್ತಾರೆ.',
  missingDetails: 'ಕೆಲವು ವಿವರಗಳು ಕಾಣೆಯಾಗಿವೆ',
  missingDetailsHint: 'ಪೋಸ್ಟ್ ಮಾಡುವ ಮೊದಲು ಕೌಶಲ್ಯ, ಸ್ಥಳ, ಸಂಭಳ ಮತ್ತು ಕಾರ್ಮಿಕರ ಸಂಖ್ಯೆ ಭರ್ತಿ ಮಾಡಿ.',
  listeningHintEmployer: 'ಈಗ ಮಾತನಾಡಿ. ಕೌಶಲ್ಯ, ಎಷ್ಟು ಕಾರ್ಮಿಕರು, ಸ್ಥಳ, ಅವಧಿ, ಸಂಭಳ ಹೇಳಿ.',
  postedJobsHeading: 'ಇತ್ತೀಚೆ ಪೋಸ್ಟ್ ಆದ ಕೆಲಸಗಳು',
  backHome: 'ಮುಖಪುಟ',
  employerContactDefault: 'ನೀಡಲಾಗಿಲ್ಲ',
};

const hi: Strings = {
  appName: 'काममित्र',
  tagline: 'काम को मज़दूर खोजने चाहिए, मज़दूर को काम नहीं।',
  speakToFind: 'काम खोजने के लिए बोलें',
  tapMic: 'माइक दबाकर बोलें',
  listening: 'सुन रहा हूँ…',
  stop: 'रुकें',
  orType: 'या अपना अनुरोध टाइप करें',
  typePlaceholder: 'उदा. मैं प्लंबर हूँ, बेंगलुरु के पास काम ढूँढ रहा हूँ',
  findWork: 'काम खोजें',
  transcript: 'आपने कहा',
  searching: 'पास का काम ढूँढ रहा हूँ…',
  noJobs: 'कोई काम नहीं मिला',
  noJobsHint: 'दूसरा कौशल आज़माएँ — प्लंबर, पेंटर, इलेक्ट्रीशियन, क्लीनर या निर्माण मददगार.',
  jobTitle: 'काम',
  location: 'जगह',
  dailyWage: 'दैनिक मज़दूरी',
  duration: 'अवधि',
  contact: 'संपर्क',
  interested: 'रुचि है',
  nextJob: 'अगला काम',
  repeat: 'दोहराएँ',
  interestConfirmed: 'रुचि दर्ज हो गई!',
  interestConfirmedDesc: 'आपने इस काम में रुचि दिखाई है। ठेकेदार को सूचित किया जाएगा।',
  startOver: 'फिर से शुरू करें',
  resultsFor: 'के लिए परिणाम',
  skillLabel: 'कौशल',
  detectedSkill: 'कौशल',
  detectedLocation: 'जगह',
  detectedAvailability: 'उपलब्धता',
  notDetected: 'पता नहीं चला',
  micUnsupported: 'इस ब्राउज़र में आवाज़ पहचान नहीं होती।',
  micUnsupportedHint: 'नीचे टाइप करें। आवाज़ के लिए Chrome इस्तेमाल करें।',
  micError: 'माइक की अनुमति नहीं मिली। अनुमति देकर फिर कोशिश करें।',
  ttsUnsupported: 'यह ब्राउज़र पढ़ नहीं सकता। विवरण स्क्रीन पर दिख रहे हैं।',
  speechNotRecognized: 'साफ़ नहीं सुनाई दिया। फिर कोशिश करें।',
  tryAgain: 'फिर कोशिश करें',
  demoLabel: 'डेमो सूची — जाँचे गए असली रिक्तियाँ नहीं',
  listeningHint: 'अभी बोलें। अपना कौशल, जगह बताएँ।',
  processing: 'आपका अनुरोध समझ रहा हूँ…',
  xJobsFound: 'काम मिले',

  findWorkDesc: 'मुझे काम चाहिए',
  hireWorkers: 'मज़दूर नियुक्त करें',
  hireWorkersDesc: 'मैं नौकरी की रिक्ति पोस्ट करना चाहता हूँ',
  homeIntro: 'आज हम आपकी कैसे मदद करें?',

  speakToPost: 'नौकरी पोस्ट करने के लिए बोलें',
  postExample: 'उदा. मुझे दो प्लंबर चाहिए बेंगलुरु के पास, दो दिन के लिए। भुगतान 800 रुपये प्रति दिन।',
  orTypeJob: 'या अपनी नौकरी की ज़रूरत टाइप करें',
  typeJobPlaceholder: 'उदा. मुझे दो प्लंबर चाहिए इंदिरानगर, दो दिन, 800 रुपये प्रति दिन',
  postJob: 'नौकरी पोस्ट करें',
  reviewPost: 'अपनी नौकरी पोस्टिंग जाँचें',
  reviewPostDesc: 'पोस्ट करने से पहले ये विवरण जाँच लें।',
  workersNeeded: 'चाहिए मज़दूर',
  editBeforePost: 'पोस्ट करने से पहले कोई भी विवरण बदल सकते हैं।',
  confirmPost: 'पुष्टि करें और पोस्ट करें',
  editDetails: 'विवरण बदलें',
  jobPosted: 'नौकरी सफलतापूर्वक पोस्ट हुई!',
  jobPostedDesc: 'आपकी नौकरी अब लाइव है। काम ढूँढते मज़दूर इसे अपने नतीजों में देखेंगे।',
  postAnother: 'एक और नौकरी पोस्ट करें',
  postedLabel: 'उपयोगकर्ता-पोस्ट डेमो सूची',
  detectedWorkers: 'मज़दूर',
  detectedWage: 'मज़दूरी / दिन',
  detectedDuration: 'अवधि',
  notSpecified: 'नहीं बताया',
  contactNameLabel: 'आपका नाम',
  contactPhoneLabel: 'आपका फ़ोन',
  contactHint: 'रुचि रखने वाले मज़दूर इस नंबर पर संपर्क करेंगे।',
  missingDetails: 'कुछ विवरण गायब हैं',
  missingDetailsHint: 'पोस्ट करने से पहले कौशल, जगह, मज़दूरी और मज़दूरों की संख्या भरें।',
  listeningHintEmployer: 'अभी बोलें। कौशल, कितने मज़दूर, जगह, अवधि, भुगतान बताएँ।',
  postedJobsHeading: 'हाल ही में पोस्ट की गई नौकरियाँ',
  backHome: 'होम',
  employerContactDefault: 'नहीं दिया',
};

export const TRANSLATIONS: Record<Language, Strings> = { en, kn, hi };

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'English',
  kn: 'ಕನ್ನಡ',
  hi: 'हिन्दी',
};

export const LANGUAGE_BCP47: Record<Language, string> = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
};
