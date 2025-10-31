import { PersonalInfo, Experience, Project, Education, SkillCategory, CodingProfile } from './types';

export const personalInfo: PersonalInfo = {
  name: "Aman Kumar",
  title: "Software Engineer 2",
  email: "amanshakya.007@gmail.com",
  phone: "8800856394",
  links: {
    portfolio: "#",
    linkedin: "https://www.linkedin.com/in/amankumar007/",
    github: "https://github.com/Amanshakya-code"
  }
};

export const experiences: Experience[] = [
  {
    company: "Thales",
    role: "Software Engineer 2",
    period: "Feb 2023 - Present",
    location: "Noida, Uttar Pradesh",
    points: [
      "Designed and developed the Electronic Seed Delivery (ESD) Portal in C# and ASP.NET, transforming manual delivery into a secure, automated, and scalable self-service platform.",
      "Built core modules like Upload/Download and Email Association, integrating with Manufacturing APIs and adhering to Clean Architecture & SOLID principles.",
      "Developed a full-fledged React-based reporting module with SSO login and interactive dashboards.",
      "Enhanced CI/CD pipelines using GitLab, SonarQube, and JFrog Artifactory for build automation and quality checks.",
      "Implemented dynamic format selection and BundleSN logic, optimizing customer seed delivery and reducing post-deployment support by ~40%.",
      "Optimized a critical Windows Service, reducing CPU usage from 90% to 30% and improving system stability."
    ]
  },
  {
    company: "AppyHigh",
    role: "Android Developer Intern",
    period: "June 2022 - July 2022",
    location: "Remote",
    points: [
      "Developed new features improving user experience for an app with 20M+ active users.",
      "Fixed crash reports and improved the crash-free user percentage."
    ]
  }
];

export const projects: Project[] = [
  {
    name: "AmiHub-Amity App",
    period: "Feb 2022 - Mar 2022",
    demoLink: "https://play.google.com/store/apps/details?id=com.amancreator.amihub&pli=1",
    description: "A utility app for Amity University students to view timetables, courses, and results. Achieved 10,000+ downloads and serves 2,000+ daily active users.",
    tech: ["MVVM Architecture", "Retrofit", "RoomDB", "Kotlin"]
  },
  {
    name: "Attendance App",
    period: "Nov 2021 - Dec 2021",
    link: "https://github.com/Amanshakya-code/Attendance_App",
    description: "Features one-click attendance tracking, sheet generation, and data storage for different dates using Room Database.",
    tech: ["Android", "RoomDB", "Java"]
  }
];

export const education: Education = {
  university: "Amity University",
  degree: "B.Tech in Computer Science",
  period: "Aug 2019 - 2023",
  location: "Noida, Uttar Pradesh"
};

export const skills: SkillCategory[] = [
    {
        category: "Languages",
        items: ["Java", "C#", "C++", "SQL", "Python", "Kotlin", "Dart"]
    },
    {
        category: "Web Development",
        items: ["HTML", "CSS", "React.js", "Tailwind CSS"]
    },
    {
        category: "Technologies/Frameworks",
        items: ["ASP.NET Core", "Spring Boot", "Firebase", "App Development"]
    },
    {
        category: "Database",
        items: ["MySQL", "PostgreSQL"]
    },
    {
        category: "DevOps & CI/CD",
        items: ["GitLab CI/CD", "SonarQube", "JFrog Artifactory", "Git", "GitHub", "AWS"]
    },
    {
        category: "Concepts & Practices",
        items: ["Clean Architecture", "SOLID Principles", "RESTful API Design", "Secure Coding", "System Design"]
    }
];

export const achievements: string[] = [
    "Top 4 coder in college (GFG).",
    "Global Rank 755 out of 8000 participants in July cook-off 2021.",
    "President of Amity-coders Club (300+ members)."
];

export const codingProfiles: CodingProfile[] = [
    {
        name: "GeeksForGeeks",
        handle: "@amanGFG",
        link: "auth.geeksforgeeks.org/user/amanshakya007/practice/"
    },
    {
        name: "LeetCode",
        handle: "@AmanLeet",
        link: "https://leetcode.com/u/user6407j/"
    },
    {
        name: "Codechef",
        handle: "@amanCode",
        link: "https://www.codechef.com/users/aman_kumar_007"
    }
];