"use client";

import { createContext, useContext, useState } from "react";

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  // Personal Information State
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    title: "",
    institution: "",
    email: "",
    phone: "",
    location: "",
    bio: "",
    profileImage: "",
  });

  // Research Interests State
  const [researchInterests, setResearchInterests] = useState([]);

  // Publications State
  const [publications, setPublications] = useState([]);

  // Research Projects State
  const [researchProjects, setResearchProjects] = useState([]);

  // Teaching Experience State
  const [teachingExperience, setTeachingExperience] = useState([]);

  // Education State
  const [education, setEducation] = useState([]);

  // Awards and Honors State
  const [awards, setAwards] = useState([]);

  // Professional Experience State
  const [professionalExperience, setProfessionalExperience] = useState([]);

  // Skills State
  const [skills, setSkills] = useState({
    technical: [],
    languages: [],
    other: [],
  });

  // Social Links State
  const [socialLinks, setSocialLinks] = useState({
    linkedin: "",
    googleScholar: "",
    researchGate: "",
    orcid: "",
    github: "",
    twitter: "",
  });

  const value = {
    personalInfo,
    setPersonalInfo,
    researchInterests,
    setResearchInterests,
    publications,
    setPublications,
    researchProjects,
    setResearchProjects,
    teachingExperience,
    setTeachingExperience,
    education,
    setEducation,
    awards,
    setAwards,
    professionalExperience,
    setProfessionalExperience,
    skills,
    setSkills,
    socialLinks,
    setSocialLinks,
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}
