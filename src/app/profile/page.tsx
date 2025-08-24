// src/app/profile/page.tsx
"use client";
import Navbar from "@/components/Navbar";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

interface UserData {
  id: string;
  username: string;
  email: string;
}

export default function ProfilePage() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const getUserDetails = async () => {
    try {
      const response = await axios.get("/api/users/me");
      setUserData(response.data.data);
    } catch (error: any) {
      toast.error("Failed to fetch user details");
      console.error("User details error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUserDetails();
  }, []);

  return (
    <div>
      <Navbar />
      
      <div className="flex flex-col items-center justify-center min-h-[80vh] py-8">
        <div className="bg-white shadow-lg rounded-lg p-8 w-[90%] max-w-[500px]">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Profile</h1>
          
          {loading ? (
            <div className="text-center">
              <p className="text-gray-600">Loading...</p>
            </div>
          ) : userData ? (
            <div className="space-y-4">
              <div className="border-b pb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <p className="text-lg text-gray-900 bg-gray-50 px-3 py-2 rounded">
                  {userData.username}
                </p>
              </div>
              
              <div className="border-b pb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <p className="text-lg text-gray-900 bg-gray-50 px-3 py-2 rounded">
                  {userData.email}
                </p>
              </div>
              
              <div className="pt-4">
                <p className="text-sm text-gray-600 text-center">
                  Welcome to your profile! You can view your account details here.
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-red-600">Failed to load user data</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}