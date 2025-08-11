'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import EmployeeFilters from '@/components/dashboard/EmployeeFilters';
import EmployeeTable from '@/components/dashboard/EmployeeTable';
import BulkActions from '@/components/dashboard/BulkActions';
import EmployeeStats from '@/components/dashboard/EmployeeStats';
import EmployeeEditModal from '@/components/dashboard/EmployeeEditModal';
import AddEmployeeModal from '@/components/dashboard/AddEmployeeModal';
import { useEmployeeManagement } from '@/hooks/useEmployeeManagement';
import { Employee } from '@/types/employee';

export default function EmployeesPage() {
  const [showFilters, setShowFilters] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  
  const {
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
  } = useEmployeeManagement();

  const handleEditEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setEditModalOpen(true);
  };

  const handleSaveEmployee = (employeeData: Partial<Employee>) => {
    if (selectedEmployee) {
      updateEmployeeProfile(selectedEmployee.id, employeeData);
    }
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
    setSelectedEmployee(null);
  };

  const handleAddEmployee = (employeeData: Omit<Employee, 'id' | 'profileComplete' | 'lastActive' | 'joinDate' | 'profileLink'>) => {
    addEmployee(employeeData);
  };

  const handleCloseAddModal = () => {
    setAddModalOpen(false);
  };

  const headerActions = (
    <>
      <EmployeeFilters
        filters={filters}
        departments={departments}
        allSkills={allSkills}
        locations={locations}
        onFilterChange={handleFilterChange}
        onClearFilters={clearFilters}
        showFilters={showFilters}
        onToggleFilters={() => setShowFilters(!showFilters)}
      />
      <button 
        onClick={() => setAddModalOpen(true)}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
      >
        Add Employee
      </button>
    </>
  );

  return (
    <div className="space-y-6">
      <DashboardHeader
        title="Employee Management"
        subtitle="Manage your workforce and employee profiles"
        actions={headerActions}
      />

      <BulkActions
        selectedCount={selectedEmployees.length}
        onClearSelection={clearSelection}
        onSendBulkProfileLinks={sendBulkProfileLinks}
      />

      <EmployeeTable
        employees={filteredEmployees}
        selectedEmployees={selectedEmployees}
        onEmployeeSelect={toggleEmployeeSelection}
        onSelectAll={toggleSelectAll}
        onSendProfileLink={sendProfileLink}
        onEditEmployee={handleEditEmployee}
      />

      <EmployeeStats employees={filteredEmployees} />

      <EmployeeEditModal
        employee={selectedEmployee}
        isOpen={editModalOpen}
        onClose={handleCloseEditModal}
        onSave={handleSaveEmployee}
      />

      <AddEmployeeModal
        isOpen={addModalOpen}
        onClose={handleCloseAddModal}
        onSave={handleAddEmployee}
      />
    </div>
  );
} 