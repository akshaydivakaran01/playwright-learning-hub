import { useState } from 'react'
import DashboardPage from './pages/DashboardPage'

export type User = {
  id: number
  name: string
  email: string
  role: 'Admin' | 'Editor' | 'Viewer'
  status: 'Active' | 'Inactive'
  joinedDate: string
}

// Simulated dataset
export const ALL_USERS: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@company.com', role: 'Admin', status: 'Active', joinedDate: '2022-01-15' },
  { id: 2, name: 'Bob Smith', email: 'bob@company.com', role: 'Editor', status: 'Active', joinedDate: '2022-03-20' },
  { id: 3, name: 'Carol White', email: 'carol@company.com', role: 'Viewer', status: 'Inactive', joinedDate: '2022-06-01' },
  { id: 4, name: 'David Brown', email: 'david@company.com', role: 'Editor', status: 'Active', joinedDate: '2023-01-10' },
  { id: 5, name: 'Eva Green', email: 'eva@company.com', role: 'Viewer', status: 'Active', joinedDate: '2023-04-22' },
  { id: 6, name: 'Frank Lee', email: 'frank@company.com', role: 'Admin', status: 'Active', joinedDate: '2021-11-05' },
  { id: 7, name: 'Grace Kim', email: 'grace@company.com', role: 'Viewer', status: 'Inactive', joinedDate: '2023-07-18' },
  { id: 8, name: 'Henry Park', email: 'henry@company.com', role: 'Editor', status: 'Active', joinedDate: '2022-09-30' },
]

export default function App() {
  return <DashboardPage />
}
