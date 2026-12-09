import React, { createContext, useContext, useEffect, useState } from 'react';
import { initialPortfolioData } from '../data/portfolioData';
import {
  AchievementItem,
  DashboardStat,
  ExperienceItem,
  ExploringItem,
  GoalItem,
  PortfolioData,
  ProfileInfo,
  ProjectItem,
  SkillItem,
} from '../types/portfolio';

const STORAGE_KEY = 'jtk_portfolio_data_v1';

interface PortfolioContextValue {
  data: PortfolioData;
  editMode: boolean;
  setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  updateProfile: (patch: Partial<ProfileInfo>) => void;
  updateStat: (id: string, value: number | null) => void;
  updateSkillProficiency: (id: string, proficiency: number | null, levelLabel?: string) => void;
  addProject: (project: Omit<ProjectItem, 'id'>) => void;
  removeProject: (id: string) => void;
  addAchievement: (achievement: Omit<AchievementItem, 'id'>) => void;
  removeAchievement: (id: string) => void;
  updateGoal: (id: string, patch: Partial<GoalItem>) => void;
  addGoal: (goal: Omit<GoalItem, 'id'>) => void;
  addExperience: (exp: Omit<ExperienceItem, 'id'>) => void;
  removeExperience: (id: string) => void;
  updateExploringStatus: (id: string, status: ExploringItem['status']) => void;
  addExploring: (item: Omit<ExploringItem, 'id'>) => void;
  resetToDefaults: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as PortfolioData;
      }
    } catch {
      // Ignore storage errors and use initial defaults
    }
    return initialPortfolioData;
  });

  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors
    }
  }, [data]);

  const updateProfile = (patch: Partial<ProfileInfo>) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const updateStat = (id: string, value: number | null) => {
    setData((prev) => ({
      ...prev,
      dashboardStats: prev.dashboardStats.map((stat: DashboardStat) =>
        stat.id === id ? { ...stat, value } : stat
      ),
    }));
  };

  const updateSkillProficiency = (
    id: string,
    proficiency: number | null,
    levelLabel?: string
  ) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((skill: SkillItem) =>
        skill.id === id
          ? {
              ...skill,
              proficiency,
              levelLabel:
                levelLabel ??
                (proficiency === null
                  ? 'Configurable'
                  : proficiency >= 80
                    ? 'Advanced'
                    : proficiency >= 50
                      ? 'Intermediate'
                      : 'Foundational'),
            }
          : skill
      ),
    }));
  };

  const addProject = (project: Omit<ProjectItem, 'id'>) => {
    const newProject: ProjectItem = {
      ...project,
      id: `proj-${Date.now()}`,
    };
    setData((prev) => ({
      ...prev,
      projects: [newProject, ...prev.projects],
    }));
  };

  const removeProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const addAchievement = (achievement: Omit<AchievementItem, 'id'>) => {
    const newAch: AchievementItem = {
      ...achievement,
      id: `ach-${Date.now()}`,
    };
    setData((prev) => ({
      ...prev,
      achievements: [newAch, ...prev.achievements],
    }));
  };

  const removeAchievement = (id: string) => {
    setData((prev) => ({
      ...prev,
      achievements: prev.achievements.filter((a) => a.id !== id),
    }));
  };

  const updateGoal = (id: string, patch: Partial<GoalItem>) => {
    setData((prev) => ({
      ...prev,
      goals: prev.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    }));
  };

  const addGoal = (goal: Omit<GoalItem, 'id'>) => {
    setData((prev) => ({
      ...prev,
      goals: [...prev.goals, { ...goal, id: `goal-${Date.now()}` }],
    }));
  };

  const addExperience = (exp: Omit<ExperienceItem, 'id'>) => {
    setData((prev) => ({
      ...prev,
      experiences: [{ ...exp, id: `exp-${Date.now()}` }, ...prev.experiences],
    }));
  };

  const removeExperience = (id: string) => {
    setData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
  };

  const updateExploringStatus = (id: string, status: ExploringItem['status']) => {
    setData((prev) => ({
      ...prev,
      exploring: prev.exploring.map((item) => (item.id === id ? { ...item, status } : item)),
    }));
  };

  const addExploring = (item: Omit<ExploringItem, 'id'>) => {
    setData((prev) => ({
      ...prev,
      exploring: [{ ...item, id: `exp-topic-${Date.now()}` }, ...prev.exploring],
    }));
  };

  const resetToDefaults = () => {
    setData(initialPortfolioData);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        editMode,
        setEditMode,
        updateProfile,
        updateStat,
        updateSkillProficiency,
        addProject,
        removeProject,
        addAchievement,
        removeAchievement,
        updateGoal,
        addGoal,
        addExperience,
        removeExperience,
        updateExploringStatus,
        addExploring,
        resetToDefaults,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
