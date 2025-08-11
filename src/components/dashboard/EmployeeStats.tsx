'use client';

import { Employee } from '@/types/employee';

interface EmployeeStatsProps {
  employees: Employee[];
}

export default function EmployeeStats({ employees }: EmployeeStatsProps) {
  const totalEmployees = employees.length;
  const benchEmployees = employees.filter(emp => emp.status === 'bench').length;
  const rentedEmployees = employees.filter(emp => emp.status === 'rented').length;
  const incompleteProfiles = employees.filter(emp => !emp.profileComplete).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="text-2xl font-bold text-gray-900">{totalEmployees}</div>
        <div className="text-sm text-gray-600">Total Employees</div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="text-2xl font-bold text-orange-600">{benchEmployees}</div>
        <div className="text-sm text-gray-600">On Bench</div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="text-2xl font-bold text-blue-600">{rentedEmployees}</div>
        <div className="text-sm text-gray-600">Rented Out</div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="text-2xl font-bold text-red-600">{incompleteProfiles}</div>
        <div className="text-sm text-gray-600">Incomplete Profiles</div>
      </div>
    </div>
  );
} 