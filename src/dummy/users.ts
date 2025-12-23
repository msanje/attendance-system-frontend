type Student = {
  id: string;
  name: string;
  profile: {
    age: number;
    primaryLanguage: string;
  };
  bio: string;
  createdAt: number;
  updatedAt: number;
  isActive: boolean;
};

export const students: Student[] = [
  {
    id: "7o0DwVp64q6HM9WOMwNE+Q==",
    name: "Akaash",
    profile: {
      age: 20,
      primaryLanguage: "English",
    },
    bio: "short neutral description",
    createdAt: 1704153600000,
    updatedAt: 1734220800000,
    isActive: true,
  },
  {
    id: "sT2uV3wX4yZ5aB6cD7eF8g==",
    name: "Priya",
    profile: {
      age: 18,
      primaryLanguage: "Hindi",
    },
    bio: "Aspiring engineer with interest in robotics",
    createdAt: 1709424000000,
    updatedAt: 1734134400000,
    isActive: true,
  },
  {
    id: "uV4wX5yZ6aB7cD8eF9gH0i==",
    name: "Rahul",
    profile: {
      age: 19,
      primaryLanguage: "English",
    },
    bio: "Computer science student passionate about AI",
    createdAt: 1706832000000,
    updatedAt: 1734048000000,
    isActive: true,
  },
  {
    id: "wX6yZ7aB8cD9eF0gH1iJ2k==",
    name: "Sneha",
    profile: {
      age: 17,
      primaryLanguage: "Tamil",
    },
    bio: "Medical aspirant with strong biology background",
    createdAt: 1712361600000,
    updatedAt: 1730419200000,
    isActive: false,
  },
  {
    id: "yZ8aB9cD0eF1gH2iJ3kL4m==",
    name: "Vikram",
    profile: {
      age: 21,
      primaryLanguage: "English",
    },
    bio: "Mathematics enthusiast preparing for competitive exams",
    createdAt: 1701532800000,
    updatedAt: 1733961600000,
    isActive: true,
  },
  {
    id: "aB0cD1eF2gH3iJ4kL5mN6o==",
    name: "Ananya",
    profile: {
      age: 16,
      primaryLanguage: "Bengali",
    },
    bio: "Creative writer interested in literature and arts",
    createdAt: 1714953600000,
    updatedAt: 1733875200000,
    isActive: true,
  },
  {
    id: "cD2eF3gH4iJ5kL6mN7oP8q==",
    name: "Arjun",
    profile: {
      age: 22,
      primaryLanguage: "Telugu",
    },
    bio: "Business administration student with entrepreneurial goals",
    createdAt: 1698921600000,
    updatedAt: 1733788800000,
    isActive: true,
  },
  {
    id: "eF4gH5iJ6kL7mN8oP9qR0s==",
    name: "Meera",
    profile: {
      age: 19,
      primaryLanguage: "Marathi",
    },
    bio: "Physics student fascinated by quantum mechanics",
    createdAt: 1707523200000,
    updatedAt: 1733702400000,
    isActive: true,
  },
  {
    id: "gH6iJ7kL8mN9oP0qR1sT2u==",
    name: "Karthik",
    profile: {
      age: 20,
      primaryLanguage: "Kannada",
    },
    bio: "Chemistry major with research interests",
    createdAt: 1703116800000,
    updatedAt: 1731888000000,
    isActive: false,
  },
  {
    id: "iJ8kL9mN0oP1qR2sT3uV4w==",
    name: "Divya",
    profile: {
      age: 18,
      primaryLanguage: "Malayalam",
    },
    bio: "Environmental science student passionate about sustainability",
    createdAt: 1710979200000,
    updatedAt: 1733616000000,
    isActive: true,
  },
];
