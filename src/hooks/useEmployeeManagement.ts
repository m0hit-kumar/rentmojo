'use client';

import { useState, useMemo } from 'react';
import { Employee, EmployeeFilters, EmployeeProfileData } from '@/types/employee';

export function useEmployeeManagement() {
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@company.com',
      position: 'Senior React Developer',
      department: 'Engineering',
      status: 'active',
      experience: 5,
      skills: ['React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind CSS'],
      hourlyRate: 85,
      profileComplete: true,
      lastActive: '2024-01-15',
      joinDate: '2022-03-15',
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      bio: 'Experienced React developer with 5+ years building scalable web applications. Passionate about clean code and user experience.',
      availability: 'full-time',
      portfolio: 'https://johndoe.dev',
      linkedin: 'https://linkedin.com/in/johndoe',
      github: 'https://github.com/johndoe',
      profileLink: '/employee/profile/1',
      workExperience: [
        {
          id: '1',
          company: 'TechCorp',
          position: 'Senior React Developer',
          startDate: '2022-03-15',
          current: true,
          description: 'Leading React development for enterprise applications',
          technologies: ['React', 'TypeScript', 'Node.js']
        }
      ],
      education: [
        {
          id: '1',
          institution: 'Stanford University',
          degree: 'Bachelor of Science',
          field: 'Computer Science',
          startDate: '2015-09-01',
          endDate: '2019-06-01',
          current: false,
          gpa: 3.8
        }
      ],
      certifications: [
        {
          id: '1',
          name: 'AWS Certified Developer',
          issuer: 'Amazon Web Services',
          issueDate: '2023-01-15',
          credentialId: 'AWS-123456'
        }
      ]
    },
    {
      id: '2',
      name: 'Sarah Wilson',
      email: 'sarah.wilson@company.com',
      position: 'Python Developer',
      department: 'Engineering',
      status: 'bench',
      experience: 3,
      skills: ['Python', 'Django', 'PostgreSQL', 'Flask', 'AWS'],
      hourlyRate: 65,
      profileComplete: false,
      lastActive: '2024-01-10',
      joinDate: '2023-01-20',
      phone: '+1 (555) 234-5678',
      location: 'Austin, TX',
      availability: 'full-time',
      profileLink: '/employee/profile/2'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike.johnson@company.com',
      position: 'DevOps Engineer',
      department: 'Engineering',
      status: 'rented',
      experience: 7,
      skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins'],
      hourlyRate: 95,
      profileComplete: true,
      lastActive: '2024-01-14',
      joinDate: '2021-08-10',
      phone: '+1 (555) 345-6789',
      location: 'Seattle, WA',
      bio: 'DevOps specialist with expertise in cloud infrastructure and CI/CD pipelines.',
      availability: 'full-time',
      linkedin: 'https://linkedin.com/in/mikejohnson',
      github: 'https://github.com/mikejohnson',
      profileLink: '/employee/profile/3'
    },
    {
      id: '4',
      name: 'Emily Chen',
      email: 'emily.chen@company.com',
      position: 'UI/UX Designer',
      department: 'Design',
      status: 'bench',
      experience: 4,
      skills: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Prototyping'],
      hourlyRate: 75,
      profileComplete: false,
      lastActive: '2024-01-12',
      joinDate: '2022-11-05',
      phone: '+1 (555) 456-7890',
      location: 'New York, NY',
      availability: 'full-time',
      profileLink: '/employee/profile/4'
    },
    {
      id: '5',
      name: 'Alex Rodriguez',
      email: 'alex.rodriguez@company.com',
      position: 'Full Stack Developer',
      department: 'Engineering',
      status: 'active',
      experience: 6,
      skills: ['React', 'Node.js', 'MongoDB', 'Express', 'GraphQL'],
      hourlyRate: 80,
      profileComplete: true,
      lastActive: '2024-01-15',
      joinDate: '2021-12-01',
      phone: '+1 (555) 567-8901',
      location: 'Miami, FL',
      bio: 'Full-stack developer with expertise in modern web technologies and scalable architectures.',
      availability: 'full-time',
      portfolio: 'https://alexrodriguez.dev',
      linkedin: 'https://linkedin.com/in/alexrodriguez',
      github: 'https://github.com/alexrodriguez',
      profileLink: '/employee/profile/5'
    },
    {
      id: '6',
      name: 'Lisa Thompson',
      email: 'lisa.thompson@company.com',
      position: 'Data Scientist',
      department: 'Data Science',
      status: 'bench',
      experience: 4,
      skills: ['Python', 'R', 'SQL', 'Machine Learning', 'TensorFlow'],
      hourlyRate: 70,
      profileComplete: false,
      lastActive: '2024-01-08',
      joinDate: '2023-06-15',
      phone: '+1 (555) 678-9012',
      location: 'Boston, MA',
      availability: 'full-time',
      profileLink: '/employee/profile/6'
    },
    {
      id: '7',
      name: 'David Kim',
      email: 'david.kim@company.com',
      position: 'Mobile Developer',
      department: 'Engineering',
      status: 'rented',
      experience: 5,
      skills: ['React Native', 'iOS', 'Android', 'Swift', 'Kotlin'],
      hourlyRate: 78,
      profileComplete: true,
      lastActive: '2024-01-13',
      joinDate: '2022-05-20',
      phone: '+1 (555) 789-0123',
      location: 'Los Angeles, CA',
      bio: 'Mobile app developer specializing in cross-platform development with React Native.',
      availability: 'full-time',
      linkedin: 'https://linkedin.com/in/davidkim',
      github: 'https://github.com/davidkim',
      profileLink: '/employee/profile/7'
    }
  ]);

  const [filters, setFilters] = useState<EmployeeFilters>({
    status: '',
    department: '',
    experience: '',
    skills: '',
    profileComplete: '',
    search: '',
    availability: '',
    location: '',
  });

  const [selectedEmployees, setSelectedEmployees] = useState<string[]>([]);

  const departments = useMemo(() => [...new Set(employees.map(emp => emp.department))], [employees]);
  const allSkills = useMemo(() => [...new Set(employees.flatMap(emp => emp.skills))], [employees]);
  const locations = useMemo(() => [...new Set(employees.map(emp => emp.location).filter((location): location is string => Boolean(location)))], [employees]);

  const filteredEmployees = useMemo(() => {
    return employees.filter(employee => {
      if (filters.status && employee.status !== filters.status) return false;
      if (filters.department && employee.department !== filters.department) return false;
      if (filters.experience) {
        const exp = parseInt(filters.experience);
        if (filters.experience.includes('+')) {
          if (employee.experience < exp) return false;
        } else {
          if (employee.experience !== exp) return false;
        }
      }
      if (filters.skills && !employee.skills.some(skill => skill.toLowerCase().includes(filters.skills.toLowerCase()))) return false;
      if (filters.profileComplete && employee.profileComplete.toString() !== filters.profileComplete) return false;
      if (filters.availability && employee.availability !== filters.availability) return false;
      if (filters.location && employee.location !== filters.location) return false;
      if (filters.search && !employee.name.toLowerCase().includes(filters.search.toLowerCase()) && 
          !employee.email.toLowerCase().includes(filters.search.toLowerCase()) &&
          !employee.position.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    });
  }, [employees, filters]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      status: '',
      department: '',
      experience: '',
      skills: '',
      profileComplete: '',
      search: '',
      availability: '',
      location: '',
    });
  };

  const sendProfileLink = (employeeId: string) => {
    const employee = employees.find(emp => emp.id === employeeId);
    if (employee) {
      const profileLink = `${window.location.origin}/employee/profile/${employeeId}`;
      console.log(`Sending profile completion link to ${employee.email}: ${profileLink}`);
      alert(`Profile completion link sent to ${employee.email}`);
    }
  };

  const sendBulkProfileLinks = () => {
    selectedEmployees.forEach(id => sendProfileLink(id));
    setSelectedEmployees([]);
  };

  const toggleEmployeeSelection = (employeeId: string) => {
    setSelectedEmployees(prev => 
      prev.includes(employeeId) 
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedEmployees.length === filteredEmployees.length) {
      setSelectedEmployees([]);
    } else {
      setSelectedEmployees(filteredEmployees.map(emp => emp.id));
    }
  };

  const clearSelection = () => {
    setSelectedEmployees([]);
  };

  const updateEmployeeProfile = (employeeId: string, profileData: Partial<EmployeeProfileData>) => {
    setEmployees(prev => prev.map(emp => 
      emp.id === employeeId 
        ? { ...emp, ...profileData, profileComplete: true }
        : emp
    ));
  };

  const addEmployee = (employeeData: Omit<Employee, 'id' | 'profileComplete' | 'lastActive' | 'joinDate' | 'profileLink'>) => {
    const newEmployee: Employee = {
      ...employeeData,
      id: (employees.length + 1).toString(),
      profileComplete: false,
      lastActive: new Date().toISOString().split('T')[0],
      joinDate: new Date().toISOString().split('T')[0],
      profileLink: `/employee/profile/${employees.length + 1}`,
      workExperience: [],
      education: [],
      certifications: [],
    };
    
    setEmployees(prev => [...prev, newEmployee]);
  };

  const getEmployeeById = (employeeId: string) => {
    return employees.find(emp => emp.id === employeeId);
  };

  return {
    employees,
    filteredEmployees,
    filters,
    selectedEmployees,
    departments,
    allSkills,
    locations,
    handleFilterChange,
    clearFilters,
    sendProfileLink,
    sendBulkProfileLinks,
    toggleEmployeeSelection,
    toggleSelectAll,
    clearSelection,
    updateEmployeeProfile,
    addEmployee,
    getEmployeeById,
  };
} 