export interface Job {
  id: string;
  title: string;
  departmentType: "state" | "city" | "county";
  departmentName: string;
  category: string;
  salaryRange: {
    min: number;
    max: number;
    hourly?: boolean;
  };
  educationRequired: string;
  requirements: string[];
  tags: {
    interests?: string[];
    strengths?: string[];
    pathway?: string[];
    workType?: string[];
  };
  description: string;
  applicationSteps: string[];
  links?: {
    apply?: string;
    exam?: string;
  };
}

export interface AssessmentAnswer {
  questionId: string;
  value: string | string[];
}

export interface AssessmentResult {
  job: Job;
  score: number;
  matchReasons: string[];
}

export interface UserTags {
  interests: string[];
  strengths: string[];
  pathway: string[];
  workType: string[];
  education?: string;
}
