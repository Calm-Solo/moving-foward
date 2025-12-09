import type { Job, AssessmentAnswer, AssessmentResult, UserTags } from "./types";
import stateJobs from "@/data/jobs/state.json";
import cityJobs from "@/data/jobs/city.json";
import countyJobs from "@/data/jobs/county.json";
import questionsData from "@/data/assessment/questions.json";

const allJobs: Job[] = [...stateJobs, ...cityJobs, ...countyJobs] as Job[];

export function extractUserTags(answers: AssessmentAnswer[]): UserTags {
  const tags: UserTags = {
    interests: [],
    strengths: [],
    pathway: [],
    workType: [],
  };

  answers.forEach((answer) => {
    const question = questionsData.questions.find((q) => q.id === answer.questionId);
    if (!question) return;

    const selectedOptions = Array.isArray(answer.value)
      ? answer.value
      : [answer.value];

    selectedOptions.forEach((value) => {
      const option = question.options.find((opt) => opt.value === value);
      if (option && option.tags) {
        const tagsData = option.tags as Record<string, unknown>;
        if (Array.isArray(tagsData.interests)) {
          tags.interests.push(...(tagsData.interests as string[]));
        }
        if (Array.isArray(tagsData.strengths)) {
          tags.strengths.push(...(tagsData.strengths as string[]));
        }
        if (Array.isArray(tagsData.pathway)) {
          tags.pathway.push(...(tagsData.pathway as string[]));
        }
        if (Array.isArray(tagsData.workType)) {
          tags.workType.push(...(tagsData.workType as string[]));
        }
        if (typeof tagsData.education === "string") {
          tags.education = tagsData.education;
        }
      }
    });
  });

  // Remove duplicates
  tags.interests = [...new Set(tags.interests)];
  tags.strengths = [...new Set(tags.strengths)];
  tags.pathway = [...new Set(tags.pathway)];
  tags.workType = [...new Set(tags.workType)];

  return tags;
}

export function matchJobs(userTags: UserTags): AssessmentResult[] {
  const results: AssessmentResult[] = [];

  allJobs.forEach((job) => {
    let score = 0;
    const matchReasons: string[] = [];

    // Match interests
    if (job.tags.interests) {
      const interestMatches = job.tags.interests.filter((interest) =>
        userTags.interests.includes(interest)
      );
      score += interestMatches.length;
      if (interestMatches.length > 0) {
        matchReasons.push(`Matches your interests: ${interestMatches.join(", ")}`);
      }
    }

    // Match strengths
    if (job.tags.strengths) {
      const strengthMatches = job.tags.strengths.filter((strength) =>
        userTags.strengths.includes(strength)
      );
      score += strengthMatches.length;
      if (strengthMatches.length > 0) {
        matchReasons.push(`Uses your strengths: ${strengthMatches.join(", ")}`);
      }
    }

    // Match pathway
    if (job.tags.pathway) {
      const pathwayMatches = job.tags.pathway.filter((path) =>
        userTags.pathway.includes(path)
      );
      score += pathwayMatches.length;
      if (pathwayMatches.length > 0) {
        matchReasons.push(`Fits your pathway: ${pathwayMatches.join(", ")}`);
      }
    }

    // Match work type
    if (job.tags.workType) {
      const workTypeMatches = job.tags.workType.filter((type) =>
        userTags.workType.includes(type)
      );
      score += workTypeMatches.length;
      if (workTypeMatches.length > 0) {
        matchReasons.push(`Matches preferred work environment: ${workTypeMatches.join(", ")}`);
      }
    }

    // Match education level (must meet requirement)
    if (userTags.education && job.educationRequired) {
      const educationLevels = ["high-school", "certificate", "associate", "bachelor"];
      const userLevel = educationLevels.indexOf(userTags.education);
      const requiredLevel = educationLevels.indexOf(job.educationRequired);
      if (userLevel >= requiredLevel) {
        score += 2; // Education match is important
        matchReasons.push(`Meets education requirements`);
      }
    }

    if (score > 0) {
      results.push({ job, score, matchReasons });
    }
  });

  // Sort by score (highest first) and return top matches
  return results.sort((a, b) => b.score - a.score).slice(0, 10);
}

export function getQuestions() {
  return questionsData.questions;
}
