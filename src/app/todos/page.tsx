// src/app/todos/page.tsx
"use client";
import Todo from "@/components/Todo";
import Navbar from "@/components/Navbar";
import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";

interface TodoItem {
  _id: string;
  title: string;
  description: string;
  isCompleted: boolean;
}

export default function TodosPage() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [todoData, setTodoData] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchTodos = async () => {
    try {
      const response = await axios.get("/api/todos");
      setTodoData(response.data.todos);
    } catch (error: any) {
      toast.error("Failed to fetch todos");
      console.error("Fetch todos error:", error);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      const response = await axios.delete("/api/todos", {
        params: { mongoId: id },
      });
      toast.success(response.data.msg);
      fetchTodos();
    } catch (error: any) {
      toast.error("Failed to delete todo");
      console.error("Delete todo error:", error);
    }
  };

  const completeTodo = async (id: string) => {
    try {
      const response = await axios.put(
        "/api/todos",
        {},
        { params: { mongoId: id } }
      );
      toast.success(response.data.msg);
      fetchTodos();
    } catch (error: any) {
      toast.error("Failed to complete todo");
      console.error("Complete todo error:", error);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData({ ...formData, [name]: value });
  };

  const onSubmitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post("/api/todos", formData);
      toast.success(response.data.msg);
      setFormData({ title: "", description: "" });
      await fetchTodos();
    } catch (error: any) {
      toast.error("Something went wrong");
      console.error("Submit todo error:", error);
    } finally {
      setLoading(false);
    }
  };

  const completedTodos = todoData.filter(todo => todo.isCompleted);
  const pendingTodos = todoData.filter(todo => !todo.isCompleted);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">My Todo List</h1>
          <p className="text-gray-600">Stay organized and get things done!</p>
          <div className="flex justify-center items-center space-x-6 mt-4">
            <div className="bg-blue-100 px-4 py-2 rounded-full">
              <span className="text-blue-800 font-semibold">{pendingTodos.length} Pending</span>
            </div>
            <div className="bg-green-100 px-4 py-2 rounded-full">
              <span className="text-green-800 font-semibold">{completedTodos.length} Completed</span>
            </div>
          </div>
        </div>

        {/* Add Todo Form */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <div className="h-8 w-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
            </div>
            Add New Todo
          </h2>
          
          <form onSubmit={onSubmitHandler} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="title" className="block text-sm font-semibold text-gray-700 mb-2">
                  Todo Title
                </label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  value={formData.title}
                  placeholder="What needs to be done?"
                  onChange={onChangeHandler}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 outline-none bg-gray-50 focus:bg-white"
                />
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  id="description"
                  placeholder="Add some details..."
                  value={formData.description}
                  onChange={onChangeHandler}
                  required
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 outline-none bg-gray-50 focus:bg-white resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className={`px-8 py-3 rounded-lg font-semibold text-white transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                }`}
              >
                {loading ? (
                  <div className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Adding...
                  </div>
                ) : (
                  <>
                    <svg className="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                    </svg>
                    Add Todo
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Todo List */}
        {todoData.length === 0 ? (
          <div className="text-center py-16">
            <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No todos yet!</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              Start by adding your first todo above. Stay organized and productive!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Pending Todos */}
            {pendingTodos.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Pending Tasks ({pendingTodos.length})
                  </h2>
                </div>
                <div className="divide-y divide-gray-100">
                  {pendingTodos.map((item, index) => (
                    <Todo
                      key={item._id}
                      id={index}
                      title={item.title}
                      description={item.description}
                      completed={item.isCompleted}
                      mongoId={item._id}
                      deleteTodo={deleteTodo}
                      completeTodo={completeTodo}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Completed Todos */}
            {completedTodos.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    Completed Tasks ({completedTodos.length})
                  </h2>
                </div>
                <div className="divide-y divide-gray-100">
                  {completedTodos.map((item, index) => (
                    <Todo
                      key={item._id}
                      id={pendingTodos.length + index}
                      title={item.title}
                      description={item.description}
                      completed={item.isCompleted}
                      mongoId={item._id}
                      deleteTodo={deleteTodo}
                      completeTodo={completeTodo}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}