import { useStored } from './hooks';

// همان کلید و نام فیلدهای کاربرگ قبلی، تا نوشته‌های ذخیره‌شدهٔ کاربران باقی بماند.
export const EMPTY_WORKSHEET = {
  projectTitle: '',
  leadResearcher: '',
  affiliation: '',
  studyType: '',
  targetAudience: '',
  problemStatement: '',
  keyFindings: '',
  mainMessage: '',
  recommendations: '',
  mediaFormat: '',
  contactInfo: '',
  chk1: false,
  chk2: false,
  chk3: false,
  chk4: false,
  chk5: false,
};

export type Worksheet = typeof EMPTY_WORKSHEET;

export const useWorksheet = () => useStored<Worksheet>('kt_message_worksheet_data', EMPTY_WORKSHEET);
