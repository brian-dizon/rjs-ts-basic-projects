export type Job = {
  id: string;
  order: number;
  title: string;
  dates: string;
  duties: string[];
  company: string;
};

export interface BtnContainerProps {
  jobs: Job[];
  currentItem: number;
  setCurrentItem: React.Dispatch<React.SetStateAction<number>>;
}

export interface JobInfoProps {
  jobs: Job[];
  currentItem: number;
}

export interface DutiesProps {
  duties: string[];
  currentItem?: number;
}
