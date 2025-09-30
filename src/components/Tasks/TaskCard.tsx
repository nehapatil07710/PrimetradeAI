import React, { useState } from 'react';
import { CreditCard as Edit2, Trash2, CheckCircle, Circle, Clock, AlertCircle } from 'lucide-react';
import Button from '../Forms/Button';

interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  createdAt: string;
  updatedAt: string;
}

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const statusIcons = {
    'todo': Circle,
    'in-progress': Clock,
    'completed': CheckCircle
  };

  const statusColors = {
    'todo': 'text-gray-400',
    'in-progress': 'text-yellow-500',
    'completed': 'text-green-500'
  };

  const priorityColors = {
    'low': 'border-l-green-500 bg-green-50',
    'medium': 'border-l-yellow-500 bg-yellow-50',
    'high': 'border-l-red-500 bg-red-50'
  };

  const priorityBadgeColors = {
    'low': 'bg-green-100 text-green-800',
    'medium': 'bg-yellow-100 text-yellow-800',
    'high': 'bg-red-100 text-red-800'
  };

  const StatusIcon = statusIcons[task.status];

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(task.id);
    } catch (error) {
      setIsDeleting(false);
    }
  };

  const nextStatus = {
    'todo': 'in-progress',
    'in-progress': 'completed',
    'completed': 'todo'
  } as const;

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow border-l-4 ${priorityColors[task.priority]}`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onStatusChange(task.id, nextStatus[task.status])}
            className={`${statusColors[task.status]} hover:opacity-70 transition-opacity`}
          >
            <StatusIcon className="w-5 h-5" />
          </button>
          <h3 className={`font-medium text-gray-900 ${task.status === 'completed' ? 'line-through opacity-60' : ''}`}>
            {task.title}
          </h3>
        </div>
        
        <div className="flex items-center space-x-1">
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${priorityBadgeColors[task.priority]}`}>
            {task.priority === 'high' && <AlertCircle className="w-3 h-3 mr-1" />}
            {task.priority}
          </span>
        </div>
      </div>

      {task.description && (
        <p className={`text-gray-600 text-sm mb-3 ${task.status === 'completed' ? 'line-through opacity-60' : ''}`}>
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${
            task.status === 'todo' ? 'bg-gray-100 text-gray-800' :
            task.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
            'bg-green-100 text-green-800'
          }`}>
            {task.status.replace('-', ' ')}
          </span>
          <span className="text-xs text-gray-500">
            {new Date(task.updatedAt).toLocaleDateString()}
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onEdit(task)}
            className="text-xs"
          >
            <Edit2 className="w-3 h-3 mr-1" />
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={handleDelete}
            loading={isDeleting}
            className="text-xs"
          >
            <Trash2 className="w-3 h-3 mr-1" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}