'use client';

import { Employee } from '@/types/employee';

interface EmployeeProfileViewProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EmployeeProfileView({
  employee,
  isOpen,
  onClose,
}: EmployeeProfileViewProps) {
  if (!isOpen || !employee) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={onClose}></div>
        </div>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-indigo-100 sm:mx-0 sm:h-10 sm:w-10">
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-sm font-medium text-indigo-600">
                    {employee.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                  {employee.name} - {employee.position}
                </h3>
                <div className="mt-4 space-y-6">
                  {/* Basic Information */}
                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-3">Basic Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <p className="text-sm text-gray-900">{employee.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Phone</label>
                        <p className="text-sm text-gray-900">{employee.phone || 'Not provided'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Location</label>
                        <p className="text-sm text-gray-900">{employee.location || 'Not specified'}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Department</label>
                        <p className="text-sm text-gray-900">{employee.department}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Experience</label>
                        <p className="text-sm text-gray-900">{employee.experience} years</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Hourly Rate</label>
                        <p className="text-sm text-gray-900">${employee.hourlyRate}/hr</p>
                      </div>
                    </div>
                  </div>

                  {/* Status and Availability */}
                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-3">Status & Availability</h4>
                    <div className="flex space-x-4">
                      <div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          employee.status === 'active' ? 'bg-green-100 text-green-800' :
                          employee.status === 'bench' ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {employee.status === 'active' ? 'Active' : 
                           employee.status === 'bench' ? 'On Bench' : 'Rented Out'}
                        </span>
                      </div>
                      {employee.availability && (
                        <div>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            employee.availability === 'full-time' ? 'bg-green-100 text-green-800' :
                            employee.availability === 'part-time' ? 'bg-yellow-100 text-yellow-800' :
                            employee.availability === 'contract' ? 'bg-purple-100 text-purple-800' :
                            'bg-indigo-100 text-indigo-800'
                          }`}>
                            {employee.availability.replace('-', ' ')}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-3">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {employee.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bio */}
                  {employee.bio && (
                    <div>
                      <h4 className="text-md font-medium text-gray-900 mb-3">Bio</h4>
                      <p className="text-sm text-gray-700">{employee.bio}</p>
                    </div>
                  )}

                  {/* Work Experience */}
                  {employee.workExperience && employee.workExperience.length > 0 && (
                    <div>
                      <h4 className="text-md font-medium text-gray-900 mb-3">Work Experience</h4>
                      <div className="space-y-3">
                        {employee.workExperience.map((exp, index) => (
                          <div key={exp.id} className="border-l-4 border-indigo-200 pl-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h5 className="text-sm font-medium text-gray-900">{exp.position}</h5>
                                <p className="text-sm text-gray-600">{exp.company}</p>
                              </div>
                              <span className="text-xs text-gray-500">
                                {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                              </span>
                            </div>
                            {exp.description && (
                              <p className="text-sm text-gray-700 mt-2">{exp.description}</p>
                            )}
                            {exp.technologies && exp.technologies.length > 0 && (
                              <div className="flex flex-wrap gap-1 mt-2">
                                {exp.technologies.map((tech, techIndex) => (
                                  <span
                                    key={techIndex}
                                    className="inline-flex px-1 py-0.5 text-xs bg-indigo-50 text-indigo-700 rounded"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {employee.education && employee.education.length > 0 && (
                    <div>
                      <h4 className="text-md font-medium text-gray-900 mb-3">Education</h4>
                      <div className="space-y-3">
                        {employee.education.map((edu, index) => (
                          <div key={edu.id} className="border-l-4 border-green-200 pl-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h5 className="text-sm font-medium text-gray-900">{edu.degree} in {edu.field}</h5>
                                <p className="text-sm text-gray-600">{edu.institution}</p>
                              </div>
                              <span className="text-xs text-gray-500">
                                {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                              </span>
                            </div>
                            {edu.gpa && (
                              <p className="text-sm text-gray-700 mt-1">GPA: {edu.gpa}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Certifications */}
                  {employee.certifications && employee.certifications.length > 0 && (
                    <div>
                      <h4 className="text-md font-medium text-gray-900 mb-3">Certifications</h4>
                      <div className="space-y-3">
                        {employee.certifications.map((cert, index) => (
                          <div key={cert.id} className="border-l-4 border-yellow-200 pl-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h5 className="text-sm font-medium text-gray-900">{cert.name}</h5>
                                <p className="text-sm text-gray-600">{cert.issuer}</p>
                              </div>
                              <span className="text-xs text-gray-500">
                                {cert.issueDate} {cert.expiryDate && `- ${cert.expiryDate}`}
                              </span>
                            </div>
                            {cert.credentialId && (
                              <p className="text-sm text-gray-700 mt-1">ID: {cert.credentialId}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Professional Links */}
                  {(employee.portfolio || employee.linkedin || employee.github) && (
                    <div>
                      <h4 className="text-md font-medium text-gray-900 mb-3">Professional Links</h4>
                      <div className="flex space-x-4">
                        {employee.portfolio && (
                          <a
                            href={employee.portfolio}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 text-sm"
                          >
                            Portfolio
                          </a>
                        )}
                        {employee.linkedin && (
                          <a
                            href={employee.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 text-sm"
                          >
                            LinkedIn
                          </a>
                        )}
                        {employee.github && (
                          <a
                            href={employee.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-800 text-sm"
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="button"
              onClick={onClose}
              className="w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 