// src/components/Todo.tsx
import React from "react";

interface TodoProps {
  id: number;
  title: string;
  description: string;
  mongoId: string;
  completed: boolean;
  deleteTodo: (id: string) => void;
  completeTodo: (id: string) => void;
}

const Todo: React.FC<TodoProps> = ({
  id,
  title,
  description,
  mongoId,
  completed,
  deleteTodo,
  completeTodo,
}) => {
  return (
    <div className={`p-6 transition-all duration-300 hover:bg-gray-50 ${completed ? 'bg-gray-50' : 'bg-white'}`}>
      <div className="flex items-start justify-between space-x-4">
        {/* Todo Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-3 mb-2">
            {/* Status Indicator */}
            <div className={`flex-shrink-0 h-3 w-3 rounded-full ${
              completed ? 'bg-green-400' : 'bg-blue-400'
            }`}></div>
            
            {/* Todo Number */}
            <span className="flex-shrink-0 text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              #{id + 1}
            </span>

            {/* Status Badge */}
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
              completed 
                ? 'bg-green-100 text-green-800' 
                : 'bg-blue-100 text-blue-800'
            }`}>
              {completed ? 'Completed' : 'Pending'}
            </span>
          </div>

          {/* Title */}
          <h3 className={`text-lg font-semibold mb-2 ${
            completed 
              ? 'line-through text-gray-500' 
              : 'text-gray-900'
          }`}>
            {title}
          </h3>

          {/* Description */}
          <p className={`text-sm leading-relaxed ${
            completed 
              ? 'line-through text-gray-400' 
              : 'text-gray-600'
          }`}>
            {description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex-shrink-0 flex space-x-2">
          {/* Complete Button - Only show if not completed */}
          {!completed && (
            <button
              onClick={() => completeTodo(mongoId)}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
              title="Mark as complete"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Done
            </button>
          )}

          {/* Delete Button */}
          <button
            onClick={() => deleteTodo(mongoId)}
            className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-red-500 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            title="Delete todo"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
            Delete
          </button>
        </div>
      </div>

      {/* Completion Celebration */}
      {completed && (
        <div className="mt-4 flex items-center text-sm text-green-600">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          Great job! This task is completed.
        </div>
      )}
    </div>
  );
};

export default Todo;