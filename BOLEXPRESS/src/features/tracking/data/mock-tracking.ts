export type ProgressStatus = 'done' | 'current' | 'pending';

export type ProgressStep = {
  label: string;
  status: ProgressStatus;
  time: string;
};

